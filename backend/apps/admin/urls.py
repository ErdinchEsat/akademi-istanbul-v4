"""
Superadmin Panel URLs
All API routes for superadmin functionality
"""

from django.urls import path
from .views import (
    DashboardStatsView,
    AcademyListCreateView,
    AcademyDetailView,
    UserListView,
    UserStatsView,
)

app_name = 'superadmin'

urlpatterns = [
    # Dashboard
    path('stats/', DashboardStatsView.as_view(), name='dashboard-stats'),
    
    # Academies
    path('academies/', AcademyListCreateView.as_view(), name='academy-list-create'),
    path('academies/<int:pk>/', AcademyDetailView.as_view(), name='academy-detail'),
    
    # Users
    path('users/', UserListView.as_view(), name='user-list'),
    path('users/stats/', UserStatsView.as_view(), name='user-stats'),
]
