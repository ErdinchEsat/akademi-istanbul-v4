"""
Superadmin Panel Serializers
All serializers for superadmin API endpoints
"""

from rest_framework import serializers
from apps.core.models import Client, User, Domain


class DashboardStatsSerializer(serializers.Serializer):
    """Dashboard statistics response"""
    totalAcademies = serializers.IntegerField()
    totalStudents = serializers.IntegerField()
    totalTeachers = serializers.IntegerField()
    activeLiveClasses = serializers.IntegerField()
    trend = serializers.DictField(required=False)


class AcademyCreateSerializer(serializers.Serializer):
    """
    Serializer for creating a new academy (tenant)
    Validates all inputs and ensures uniqueness
    """
    name = serializers.CharField(max_length=100, help_text="Academy name")
    schema_name = serializers.CharField(
        max_length=63,
        help_text="Database schema name (lowercase, no spaces, e.g., 'umraniye')"
    )
    domain = serializers.CharField(
        max_length=253,
        help_text="Domain (e.g., 'umraniye.localhost' or 'umraniye.akademi.istanbul')"
    )
    
    # Admin user details
    admin_email = serializers.EmailField(help_text="Admin user email")
    admin_username = serializers.CharField(max_length=150, help_text="Admin username")
    admin_password = serializers.CharField(
        max_length=128,
        write_only=True,
        help_text="Admin password"
    )
    admin_first_name = serializers.CharField(max_length=150, required=False, allow_blank=True)
    admin_last_name = serializers.CharField(max_length=150, required=False, allow_blank=True)
    
    def validate_schema_name(self, value):
        """Validate schema name is unique and valid"""
        import re
        
        # Must be lowercase alphanumeric + underscore
        if not re.match(r'^[a-z0-9_]+$', value):
            raise serializers.ValidationError(
                "Schema name must contain only lowercase letters, numbers, and underscores"
            )
        
        # Reserved names
        reserved = ['public', 'www', 'admin', 'api', 'static', 'media']
        if value in reserved:
            raise serializers.ValidationError(f"'{value}' is a reserved schema name")
        
        # Check uniqueness
        if Client.objects.filter(schema_name=value).exists():
            raise serializers.ValidationError(f"Schema '{value}' already exists")
        
        return value
    
    def validate_domain(self, value):
        """Validate domain is unique"""
        if Domain.objects.filter(domain=value).exists():
            raise serializers.ValidationError(f"Domain '{value}' already exists")
        return value
    
    def validate_admin_username(self, value):
        """Check username uniqueness in public schema"""
        if User.objects.filter(username=value).exists():
            raise serializers.ValidationError(f"Username '{value}' already exists")
        return value
    
    def validate_admin_email(self, value):
        """Check email uniqueness in public schema"""
        if User.objects.filter(email=value).exists():
            raise serializers.ValidationError(f"Email '{value}' already exists")
        return value


class AcademySerializer(serializers.ModelSerializer):
    """Academy/Tenant serializer for list/detail views"""
    studentCount = serializers.SerializerMethodField()
    teacherCount = serializers.SerializerMethodField()
    adminCount = serializers.SerializerMethodField()
    
    class Meta:
        model = Client
        fields = [
            'id', 'schema_name', 'name',
            'created_on',
            'studentCount', 'teacherCount', 'adminCount'
        ]
    
    def get_studentCount(self, obj):
        # TODO: Implement actual count from tenant schema
        return 0
    
    def get_teacherCount(self, obj):
        return 0
    
    def get_adminCount(self, obj):
        return 0


class UserSerializer(serializers.ModelSerializer):
    """User serializer for list views"""
    class Meta:
        model = User
        fields = [
            'id', 'username', 'email', 'first_name', 'last_name',
            'role', 'is_active', 'date_joined', 'last_login'
        ]


class UserStatsSerializer(serializers.Serializer):
    """User statistics response"""
    totalStudents = serializers.IntegerField()
    totalTeachers = serializers.IntegerField()
    totalAdmins = serializers.IntegerField()
    activeToday = serializers.IntegerField()
