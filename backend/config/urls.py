from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

from apps.core.views import CustomTokenObtainPairView

urlpatterns = [
    path('admin/', admin.site.urls),
    # Specific paths to avoid collision
    path('api/v1/admin/', include('apps.admin.urls')),  # Superadmin panel
    path('api/v1/auth/', include('apps.core.urls')),    # Auth, users
    path('api/v1/lms/', include('apps.lms.urls')),      # Courses, lessons (tenant-specific)
    # JWT tokens
    path('api/v1/token/', CustomTokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/v1/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
]

# Serve media files in development with Range support
if settings.DEBUG:
    from django.urls import re_path
    from apps.core.views import stream_video
    
    urlpatterns += [
        re_path(r'^media/(?P<path>.*)$', stream_video),
    ]
