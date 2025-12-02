# 📚 Backend API Spesifikasyonları

**Proje:** Akademi Istanbul  
**Versiyon:** 3.0  
**Güncellenme:** 30 Kasım 2024

---

## 🎯 API Endpoints (Tüm Listesi)

### 1. Authentication & Authorization

```
POST   /api/v1/auth/register/
POST   /api/v1/auth/login/
POST   /api/v1/auth/logout/
POST   /api/v1/auth/refresh/
GET    /api/v1/auth/me/
PUT    /api/v1/auth/me/
POST   /api/v1/auth/change-password/
POST   /api/v1/auth/reset-password/
```

### 2. Tenants (Multi-Tenant)

```
GET    /api/v1/tenants/              # List all (superadmin only)
POST   /api/v1/tenants/              # Create (superadmin only)
GET    /api/v1/tenants/current/      # Get current tenant
GET    /api/v1/tenants/{id}/         # Get specific
PUT    /api/v1/tenants/{id}/         # Update
DELETE /api/v1/tenants/{id}/         # Delete (soft)
```

### 3. Users & Roles

```
GET    /api/v1/users/                # List users (tenant-scoped)
POST   /api/v1/users/                # Create user
GET    /api/v1/users/{id}/           # Get user
PUT    /api/v1/users/{id}/           # Update user
DELETE /api/v1/users/{id}/           # Delete user

GET    /api/v1/roles/                # List roles
POST   /api/v1/roles/                # Create role
GET    /api/v1/permissions/          # List all permissions
POST   /api/v1/users/{id}/roles/     # Assign role
DELETE /api/v1/users/{id}/roles/{role_id}/  # Remove role
```

### 4. Courses (LMS)

```
GET    /api/v1/courses/              # List courses (tenant-scoped)
POST   /api/v1/courses/              # Create course (admin only)
GET    /api/v1/courses/{id}/         # Get course
PUT    /api/v1/courses/{id}/         # Update course
DELETE /api/v1/courses/{id}/         # Delete course (cascade)

POST   /api/v1/courses/{id}/enroll/  # Enroll student
POST   /api/v1/courses/{id}/assign-teacher/  # Assign teacher
```

### 5. Modules & Lessons

```
GET    /api/v1/courses/{course_id}/modules/
POST   /api/v1/courses/{course_id}/modules/
GET    /api/v1/modules/{id}/
PUT    /api/v1/modules/{id}/
DELETE /api/v1/modules/{id}/

GET    /api/v1/modules/{module_id}/lessons/
POST   /api/v1/modules/{module_id}/lessons/
GET    /api/v1/lessons/{id}/
PUT    /api/v1/lessons/{id}/
DELETE /api/v1/lessons/{id}/
```

### 6. File Upload

```
POST   /api/v1/files/upload/         # Upload file to S3
GET    /api/v1/files/{id}/           # Get file metadata
DELETE /api/v1/files/{id}/           # Delete file (async)
GET    /api/v1/files/{id}/signed-url/  # Get presigned URL
```

### 7. Assignments & Quizzes

```
POST   /api/v1/lessons/{id}/assignments/
GET    /api/v1/assignments/{id}/
POST   /api/v1/assignments/{id}/submit/
GET    /api/v1/assignments/{id}/submissions/
POST   /api/v1/submissions/{id}/grade/

POST   /api/v1/lessons/{id}/quizzes/
GET    /api/v1/quizzes/{id}/
POST   /api/v1/quizzes/{id}/take/
POST   /api/v1/quizzes/{id}/submit/
```

### 8. Live Classes

```
GET    /api/v1/live-classes/
POST   /api/v1/live-classes/
GET    /api/v1/live-classes/{id}/
POST   /api/v1/live-classes/{id}/join/
POST   /api/v1/live-classes/{id}/end/
```

### 9. Studio Reservations (Core Academy Only)

```
GET    /api/v1/studios/              # List studios
POST   /api/v1/reservations/         # Request booking
GET    /api/v1/reservations/         # List reservations
PUT    /api/v1/reservations/{id}/approve/  # Approve (admin)
PUT    /api/v1/reservations/{id}/reject/   # Reject
```

### 10. Commerce & Subscriptions

```
GET    /api/v1/plans/                # List pricing plans
POST   /api/v1/subscriptions/        # Create subscription
GET    /api/v1/subscriptions/current/
PUT    /api/v1/subscriptions/cancel/
POST   /api/v1/webhooks/stripe/      # Stripe webhook
```

### 11. Analytics & Reporting

```
GET    /api/v1/analytics/dashboard/  # Dashboard stats
GET    /api/v1/analytics/courses/    # Course analytics
GET    /api/v1/analytics/users/      # User analytics
GET    /api/v1/analytics/revenue/    # Revenue (admin)
```

### 12. Notifications

```
GET    /api/v1/notifications/        # List notifications
PUT    /api/v1/notifications/{id}/read/
PUT    /api/v1/notifications/read-all/
DELETE /api/v1/notifications/{id}/
```

### 13. Superadmin

```
GET    /api/v1/admin/stats/          # Global stats
GET    /api/v1/admin/academies/      # All academies
GET    /api/v1/admin/users/          # All users
GET    /api/v1/admin/audit-logs/     # Audit trail
POST   /api/v1/admin/tenants/provision/  # Create academy
```

---

## 🔐 Güvenlik & İzinler

### Permission Matrix

| Endpoint | Student | Teacher | Admin | Superadmin |
|----------|---------|---------|-------|------------|
| GET courses | ✅ (enrolled) | ✅ (assigned) | ✅ (all) | ✅ (all tenants) |
| POST courses | ❌ | ❌ | ✅ | ✅ |
| POST assignments | ❌ | ✅ | ✅ | ✅ |
| GET analytics | ❌ | ⚠️ (own) | ✅ | ✅ |
| POST tenants | ❌ | ❌ | ❌ | ✅ |

---

## 📊 Response Formats

### Success (200/201)
```json
{
  "data": {...},
  "message": "Operation successful"
}
```

### Paginated (200)
```json
{
  "count": 100,
  "next": "?page=2",
  "previous": null,
  "results": [...]
}
```

### Error (4xx/5xx)
```json
{
  "error": "Error message",
  "code": "ERR_CODE",
  "details": {...}
}
```

---

**UPDATE:** Bu API listesi projenin ilerlemesiyle güncellenecek.
