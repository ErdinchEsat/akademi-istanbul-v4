from django_tenants.test.cases import TenantTestCase
from django.core.files.uploadedfile import SimpleUploadedFile
from django.contrib.auth import get_user_model
from unittest.mock import patch, MagicMock
from django.db import transaction
from apps.core.models import Client
from apps.lms.models import Course, Module, VideoLesson
from apps.lms.views import CourseViewSet, ModuleViewSet
from rest_framework.test import APIRequestFactory, force_authenticate

User = get_user_model()

class CourseDeletionTest(TenantTestCase):
    def setUp(self):
        super().setUp()
        # TenantTestCase creates a tenant and activates it.
        # self.tenant is available.
        
        self.user = User.objects.create_user(username="instructor", password="password", tenant=self.tenant, role='INSTRUCTOR')
        
        self.course = Course.objects.create(
            title="Test Course",
            slug="test-course",
            tenant=self.tenant,
            instructor=self.user,
            image=SimpleUploadedFile("test_image.jpg", b"content", content_type="image/jpeg")
        )
        
        self.module = Module.objects.create(course=self.course, title="Module 1")
        self.lesson = VideoLesson.objects.create(
            module=self.module,
            title="Video Lesson",
            source_file=SimpleUploadedFile("video.mp4", b"video content", content_type="video/mp4")
        )

    @patch('apps.lms.signals.cleanup_media_files_task.delay')
    def test_course_delete_endpoint(self, mock_task):
        """Test DELETE /lms/courses/<id>/ triggers cleanup"""
        factory = APIRequestFactory()
        view = CourseViewSet.as_view({'delete': 'destroy'})
        
        # Mock transaction.on_commit to execute immediately
        with patch('django.db.transaction.on_commit') as mock_on_commit:
            mock_on_commit.side_effect = lambda func: func()
            
            request = factory.delete(f'/lms/courses/{self.course.id}/', HTTP_X_TENANT_ID=str(self.tenant.id))
            force_authenticate(request, user=self.user)
            response = view(request, pk=self.course.id)
            
            self.assertEqual(response.status_code, 204)
            self.assertFalse(Course.objects.filter(id=self.course.id).exists())
            
            # Verify tasks called (Course image + Lesson video)
            self.assertTrue(mock_task.called)
            
            # Check if course image key was passed
            calls = [args[1]['file_keys'][0] for args in mock_task.call_args_list if 'file_keys' in args[1]]
            
            # Verify objects are deleted
            self.assertFalse(Course.objects.filter(id=self.course.id).exists())
            self.assertFalse(Module.objects.filter(id=self.module.id).exists())
            self.assertFalse(VideoLesson.objects.filter(id=self.lesson.id).exists())

            self.assertTrue(any('test_image' in key for key in calls))
            self.assertTrue(any('video' in key for key in calls))

    @patch('apps.lms.signals.cleanup_media_files_task.delay')
    def test_module_delete_endpoint(self, mock_task):
        """Test DELETE /lms/modules/<id>/ triggers cleanup"""
        factory = APIRequestFactory()
        view = ModuleViewSet.as_view({'delete': 'destroy'})
        
        # Mock transaction.on_commit to execute immediately
        with patch('django.db.transaction.on_commit') as mock_on_commit:
            mock_on_commit.side_effect = lambda func: func()
            
            request = factory.delete(f'/lms/modules/{self.module.id}/', HTTP_X_TENANT_ID=str(self.tenant.id))
            force_authenticate(request, user=self.user)
            response = view(request, pk=self.module.id)
            
            self.assertEqual(response.status_code, 204)
            self.assertFalse(Module.objects.filter(id=self.module.id).exists())
            self.assertTrue(Course.objects.filter(id=self.course.id).exists()) # Course remains
            
            # Verify lesson video cleanup
            self.assertTrue(mock_task.called)
            calls = [args[1]['file_keys'][0] for args in mock_task.call_args_list if 'file_keys' in args[1]]
            self.assertTrue(any('video' in key for key in calls))


