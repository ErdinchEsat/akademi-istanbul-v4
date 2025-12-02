"""
Admin App Configuration
Superadmin panel backend
"""

from django.apps import AppConfig


class AdminConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'apps.admin'
    label = 'superadmin'  # Avoid conflict with django.contrib.admin
