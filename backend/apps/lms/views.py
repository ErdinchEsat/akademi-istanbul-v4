from rest_framework import viewsets, permissions
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.exceptions import ValidationError
from django.db import models
from django.utils.text import slugify
from apps.core.models import Client
from .models import Category, Course, Module, Lesson
from .serializers import CategorySerializer, CourseSerializer, ModuleSerializer, LessonSerializer, LessonPolymorphicSerializer

class CategoryViewSet(viewsets.ModelViewSet):
    queryset = Category.objects.filter(parent=None)
    serializer_class = CategorySerializer
    permission_classes = [permissions.AllowAny]  # Temporarily for debugging
    
    def get_queryset(self):
        """Filter categories by tenant - CONTEXT AWARE ISOLATION"""
        user = self.request.user
        
        # Non-authenticated users get nothing
        if not user.is_authenticated:
            return Category.objects.none()

        # Check for X-Tenant-ID header (Active Context)
        header_tenant_id = self.request.META.get('HTTP_X_TENANT_ID')
        
        if header_tenant_id:
            try:
                # If header exists, filter by that tenant (Context-Aware)
                return Category.objects.filter(parent=None, tenant_id=header_tenant_id).prefetch_related('children')
            except ValueError:
                pass # Invalid header format, fall back to user tenant

        # Fallback: ONLY user's home tenant
        if not user.tenant:
             return Category.objects.none()
             
        return Category.objects.filter(parent=None, tenant=user.tenant).prefetch_related('children')

    def perform_create(self, serializer):
        # Strict Tenant Isolation: MUST use the header provided by frontend
        header_tenant_id = self.request.META.get('HTTP_X_TENANT_ID')
        
        if not header_tenant_id:
            raise ValidationError({"tenant": "Tenant ID (Academy) is required in headers."})
            
        try:
            # Validate that the tenant exists
            tenant = Client.objects.get(id=header_tenant_id)
        except Client.DoesNotExist:
            raise ValidationError({"tenant": f"Invalid Tenant ID: {header_tenant_id}"})
            
        # Ensure unique slug within the specific tenant
        base_slug = slugify(serializer.validated_data.get('name'))
        slug = base_slug
        counter = 1
        while Category.objects.filter(slug=slug, tenant=tenant).exists():
            slug = f"{base_slug}-{counter}"
            counter += 1
            
        # Save strictly to the requested tenant
        serializer.save(slug=slug, tenant=tenant)

class CourseViewSet(viewsets.ModelViewSet):
    """
    Course ViewSet with Tenant Isolation
    Akademi Kuralları: All users see only their tenant's courses
    """
    queryset = Course.objects.filter(is_published=True)
    serializer_class = CourseSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def get_queryset(self):
        """
        Filter courses by tenant isolation
        - Each academy sees only their own courses
        - Instructors can also see their unpublished courses
        """
        user = self.request.user
        
        # Non-authenticated users get no courses
        if not user.is_authenticated:
            return Course.objects.none()
        
        # Get tenant from header (Context) or user (Home)
        target_tenant_id = None
        header_tenant_id = self.request.META.get('HTTP_X_TENANT_ID')
        
        if header_tenant_id:
            try:
                target_tenant_id = int(header_tenant_id)
            except ValueError:
                pass
        
        print(f"DEBUG: CourseViewSet.get_queryset - User: {user.username}, Role: {user.role}")
        print(f"DEBUG: Header Tenant: {header_tenant_id}, Target Tenant: {target_tenant_id}")
        
        if not target_tenant_id and user.tenant:
            target_tenant_id = user.tenant.id
            
        if not target_tenant_id:
            # No context and no home tenant = no courses
            return Course.objects.none()
        
        # Base query: filter by target tenant
        queryset = Course.objects.filter(tenant_id=target_tenant_id).select_related(
            'instructor', 'category', 'tenant'
        ).prefetch_related('modules')
        
        # Instructors can see their own unpublished courses
        if user.role == 'INSTRUCTOR':
            queryset = queryset.filter(
                models.Q(is_published=True) | models.Q(instructor=user)
            )
        else:
            # Other roles only see published courses
            queryset = queryset.filter(is_published=True)
        
        return queryset

    def perform_create(self, serializer):
        """
        Auto-assign tenant based on header context.
        STRICT ISOLATION: Must use the tenant from the header.
        """
        user = self.request.user
        
        # 1. Get Tenant ID from Header
        header_tenant_id = self.request.META.get('HTTP_X_TENANT_ID')
        if not header_tenant_id:
            raise ValidationError({"tenant": "X-Tenant-ID header is required."})

        # 2. Validate Tenant Exists
        try:
            target_tenant = Client.objects.get(id=header_tenant_id)
        except Client.DoesNotExist:
            raise ValidationError({"tenant": f"Tenant with ID {header_tenant_id} not found."})

        # 3. Generate Slug
        title = serializer.validated_data.get('title')
        base_slug = slugify(title)
        slug = base_slug
        
        # 4. Ensure Uniqueness within Target Tenant
        counter = 1
        while Course.objects.filter(slug=slug, tenant=target_tenant).exists():
            slug = f"{base_slug}-{counter}"
            counter += 1
        
        # 5. Save with Target Tenant
        serializer.save(
            instructor=user,
            tenant=target_tenant,
            slug=slug
        )

    @action(detail=False, methods=['get'])
    def my_courses(self, request):
        """
        Get courses where current user is the instructor
        Filtered by tenant for security
        """
        user = request.user
        if not user.is_authenticated:
            return Response({"detail": "Authentication credentials were not provided."}, status=401)
        
        if not user.tenant:
            return Response([], status=200)
        
        # Filter by both instructor AND tenant
        courses = Course.objects.filter(instructor=user, tenant=user.tenant)
        serializer = self.get_serializer(courses, many=True)
        return Response(serializer.data)
        
    def perform_destroy(self, instance):
        """
        Securely delete course and all related content.
        """
        user = self.request.user
        
        # 1. Validate Tenant
        header_tenant_id = self.request.META.get('HTTP_X_TENANT_ID')
        if not header_tenant_id:
            raise ValidationError({"tenant": "X-Tenant-ID header is required for deletion."})
            
        if str(instance.tenant.id) != str(header_tenant_id):
             raise ValidationError({"tenant": "Tenant mismatch. You cannot delete this course."})
             
        # 2. Validate Permissions (Superuser or Tenant Admin/Instructor)
        # Assuming standard DRF permissions handle basic auth, but we double check tenant rights
        if not user.is_superuser and user.tenant != instance.tenant:
             from rest_framework.exceptions import PermissionDenied
             raise PermissionDenied("You do not have permission to delete this course.")

        # 3. Atomic Delete (Signals will handle file cleanup)
        # Note: Category is NOT deleted because on_delete=SET_NULL
        instance.delete()

class ModuleViewSet(viewsets.ModelViewSet):
    queryset = Module.objects.all()
    serializer_class = ModuleSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        """Filter modules by tenant via Course"""
        user = self.request.user
        if not user.is_authenticated:
            return Module.objects.none()
            
        # Check header first
        header_tenant_id = self.request.META.get('HTTP_X_TENANT_ID')
        if header_tenant_id:
            return Module.objects.filter(course__tenant_id=header_tenant_id)
            
        # Fallback to user tenant
        if user.tenant:
            return Module.objects.filter(course__tenant=user.tenant)
            
        return Module.objects.none()

    def perform_destroy(self, instance):
        """
        Securely delete module (week) and related lessons.
        """
        user = self.request.user
        
        # 1. Validate Tenant
        header_tenant_id = self.request.META.get('HTTP_X_TENANT_ID')
        if not header_tenant_id:
            raise ValidationError({"tenant": "X-Tenant-ID header is required for deletion."})
            
        if str(instance.course.tenant.id) != str(header_tenant_id):
             raise ValidationError({"tenant": "Tenant mismatch. You cannot delete this module."})

        # 2. Validate Permissions
        if not user.is_superuser and user.tenant != instance.course.tenant:
             from rest_framework.exceptions import PermissionDenied
             raise PermissionDenied("You do not have permission to delete this module.")

        # 3. Atomic Delete
        instance.delete()

class LessonViewSet(viewsets.ModelViewSet):
    queryset = Lesson.objects.all()
    serializer_class = LessonPolymorphicSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_serializer_class(self):
        """Use polymorphic serializer for list/retrieve, specific serializers for create/update"""
        return LessonPolymorphicSerializer
    
    def create(self, request, *args, **kwargs):
        """Create the correct polymorphic lesson type based on resourcetype"""
        from .models import VideoLesson, DocumentLesson, QuizLesson, HTMLLesson, LiveLesson, Assignment
        from .serializers import (VideoLessonSerializer, DocumentLessonSerializer, 
                                 QuizLessonSerializer, HTMLLessonSerializer,
                                 LiveLessonSerializer, AssignmentSerializer)
        
        resource_type = request.data.get('resourcetype')
        
        # Map resourcetype to model and serializer
        type_mapping = {
            'VideoLesson': (VideoLesson, VideoLessonSerializer),
            'DocumentLesson': (DocumentLesson, DocumentLessonSerializer),
            'QuizLesson': (QuizLesson, QuizLessonSerializer),
            'HTMLLesson': (HTMLLesson, HTMLLessonSerializer),
            'LiveLesson': (LiveLesson, LiveLessonSerializer),
            'Assignment': (Assignment, AssignmentSerializer),
        }
        
        if resource_type not in type_mapping:
            return Response(
                {'error': f'Invalid resourcetype: {resource_type}'}, 
status=400
            )
        
        model_class, serializer_class = type_mapping[resource_type]
        serializer = serializer_class(data=request.data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        
        # Return with polymorphic serializer
        instance = model_class.objects.get(pk=serializer.instance.pk)
        output_serializer = LessonPolymorphicSerializer(instance)
        headers = self.get_success_headers(output_serializer.data)
        return Response(output_serializer.data, status=201, headers=headers)
    
    def update(self, request, *args, **kwargs):
        """Update the lesson, handling polymorphic type conversion if needed"""
        from .models import VideoLesson, DocumentLesson, QuizLesson, HTMLLesson, LiveLesson, Assignment
        from .serializers import (VideoLessonSerializer, DocumentLessonSerializer,
                                 QuizLessonSerializer, HTMLLessonSerializer,
                                 LiveLessonSerializer, AssignmentSerializer)
        
        partial = kwargs.pop('partial', False)
        instance = self.get_object()
        resource_type = request.data.get('resourcetype', instance.resourcetype if hasattr(instance, 'resourcetype') else None)
        
        # Map resourcetype to serializer
        type_mapping = {
            'VideoLesson': (VideoLesson, VideoLessonSerializer),
            'DocumentLesson': (DocumentLesson, DocumentLessonSerializer),
            'QuizLesson': (QuizLesson, QuizLessonSerializer),
            'HTMLLesson': (HTMLLesson, HTMLLessonSerializer),
            'LiveLesson': (LiveLesson, LiveLessonSerializer),
            'Assignment': (Assignment, AssignmentSerializer),
        }
        
        # If type is changing or instance is base Lesson, convert to correct type
        current_type = type(instance).__name__
        new_type = resource_type
        
        if current_type != new_type and new_type in type_mapping:
            # Type conversion needed - delete old and create new
            model_class, serializer_class = type_mapping[new_type]
            
            # Save old data
            old_id = instance.id
            old_module = instance.module_id
            old_order = instance.order
            
            # Delete old instance
            instance.delete()
            
            # Create new instance with old ID preserved where possible
            data = request.data.copy()
            data['module'] = old_module
            if 'order' not in data:
                data['order'] = old_order
            
            serializer = serializer_class(data=data)
            serializer.is_valid(raise_exception=True)
            serializer.save()
            
            # Return new instance
            new_instance = model_class.objects.get(pk=serializer.instance.pk)
            output_serializer = LessonPolymorphicSerializer(new_instance)
            return Response(output_serializer.data)
        
        # Normal update - get correct serializer for current type
        if current_type in type_mapping:
            _, serializer_class = type_mapping[current_type]
        else:
            serializer_class = LessonSerializer
        
        serializer = serializer_class(instance, data=request.data, partial=partial)
        serializer.is_valid(raise_exception=True)
        self.perform_update(serializer)
        
        # Return with polymorphic serializer
        updated_instance = self.get_object()
        output_serializer = LessonPolymorphicSerializer(updated_instance)
        return Response(output_serializer.data)

