# 🎯 2 GÜNLÜK KEMİK YAPI PLANI

**Tarih:** 30 Kasım 2024  
**Deadline:** 2 Aralık 2024 (48 saat)  
**Hedef:** Projenin temel iskeleti hazır olsun

---

## ✅ MEVCUT DURUM (Bitmiş)

- ✅ Superadmin Backend (8 endpoint)
- ✅ Superadmin Frontend (%80)
- ✅ JWT Auth
- ✅ CORS fixed
- ✅ Database ready

---

## 🎯 2 GÜNDE YAPILACAKLAR (Priority Order)

### GÜN 1: Backend Kemik (8 saat)

#### ✅ 1.1 Tenant Isolation (2 saat)
**Neden:** Her akademi birbirini görmemeli

```
[ ] apps/core/middleware.py → TenantMiddleware ekle
[ ] Tüm modellere tenant_id ekle (migration)
[ ] Test: Tenant A, Tenant B'yi göremiyor
```

#### ✅ 1.2 RBAC Temeli (2 saat)  
**Neden:** Roller netleşmeli (student, teacher, admin)

```
[ ] apps/core/models.py → Role, Permission modelleri
[ ] Decorator: @require_permission('lms.create_course')
[ ] Test: Teacher ders oluşturamaz
```

#### ✅ 1.3 File Upload Servisi (2 saat)
**Neden:** Video/dosya upload tek yerden

```
[ ] apps/core/services/file_service.py
[ ] S3 + CloudFront entegrasyonu
[ ] Test: Upload + Delete
```

#### ✅ 1.4 Celery Task Queue (2 saat)
**Neden:** Ağır işler background'da

```
[ ] Celery setup (docker-compose)
[ ] Task: process_video, send_email
[ ] Test: Task çalışıyor
```

---

### GÜN 2: Frontend Kemik + Integration (8 saat)

#### ✅ 2.1 Tenant Context (1 saat)
**Neden:** Frontend hangi tenant'ta bilmeli

```
[ ] src/contexts/TenantContext.tsx
[ ] useTenant() hook
[ ] Tüm API çağrılarına tenant header
```

#### ✅ 2.2 Permission Guards (1 saat)
**Neden:** Butonlar role göre gizlenmeli

```
[ ] src/hooks/usePermission.ts
[ ] <CanAccess permission="..."> component
[ ] Menü itemleri role göre
```

#### ✅ 2.3 File Upload Component (2 saat)
**Neden:** Drag-drop reusable olsun

```
[ ] src/components/FileUpload.tsx
[ ] Progress bar
[ ] S3 direct upload
```

#### ✅ 2.4 Full Integration Test (2 saat)
**Neden:** End-to-end çalıştığını görelim

```
[ ] Login → Dashboard → Upload file → Create course
[ ] Tenant A login → Tenant B göremiyor
[ ] Teacher login → Create course button yok
```

#### ✅ 2.5 Deployment (2 saat)
**Neden:** Production'a hazır olsun

```
[ ] docker-compose.prod.yml
[ ] Nginx config
[ ] SSL certificate
[ ] Health checks
```

---

## 📋 DETAYLI TASK LİSTESİ

### Backend Tasks (Sıralı)

```markdown
1. [ ] TenantMiddleware oluştur
   - File: apps/core/middleware.py
   - Logic: request.tenant = get_tenant_from_subdomain()
   - Test: curl with Host header

2. [ ] Migration: Add tenant_id
   - python manage.py makemigrations
   - Add tenant_id to: Course, Module, Lesson, Assignment
   - python manage.py migrate

3. [ ] Role models
   - File: apps/core/models.py
   - Models: Role, Permission, UserRole
   - Seed: create basic roles (student, teacher, admin)

4. [ ] Permission decorator
   - File: apps/core/permissions.py
   - @require_permission(perm)
   - Check: user.has_tenant_permission(tenant, perm)

5. [ ] FileService
   - File: apps/core/services/file_service.py
   - Methods: upload(), delete(), get_signed_url()
   - S3 client: boto3

6. [ ] Celery setup
   - docker-compose.yml: add celery service
   - backend/celery.py: app config
   - tasks.py: @shared_task decorators

7. [ ] Integration tests
   - tests/test_tenant_isolation.py
   - tests/test_permissions.py
   - tests/test_file_upload.py
```

### Frontend Tasks (Sıralı)

```markdown
1. [ ] TenantContext
   - File: src/contexts/TenantContext.tsx
   - State: currentTenant
   - API: /api/v1/tenants/current/

2. [ ] useTenant hook
   - File: src/hooks/useTenant.ts
   - Return: {tenant, loading, error}

3. [ ] usePermission hook
   - File: src/hooks/usePermission.ts
   - Check: hasPermission(perm)

4. [ ] CanAccess component
   - File: src/components/CanAccess.tsx
   - Usage: <CanAccess permission="...">{children}</CanAccess>

5. [ ] FileUpload component
   - File: src/components/FileUpload.tsx
   - Features: drag-drop, progress, preview

6. [ ] API client update
   - src/api/client.ts
   - Add tenant header to all requests
   - Add file upload method

7. [ ] E2E test
   - Playwright/Cypress
   - Test: full flow tenant A/B
```

---

## 🎯 SUCCESS CRITERIA (2 Gün Sonra)

### Must Have ✅
- [ ] Tenant isolation çalışıyor
- [ ] Roller tanımlı (student, teacher, admin)
- [ ] File upload çalışıyor (S3)
- [ ] Background jobs çalışıyor (Celery)
- [ ] Frontend tenant-aware
- [ ] Permission guards çalışıyor

### Nice to Have ⚠️
- [ ] SSL certificate
- [ ] Monitoring dashboard
- [ ] Auto-scaling config

---

## 📦 BAĞIMLILIKLAR

```
Day 1:
  1.1 Tenant Middleware → 1.2 RBAC (depends on tenant)
  1.3 File Service → (independent)
  1.4 Celery → 1.3 File (uses for async delete)

Day 2:
  2.1 Tenant Context → 2.2 Permissions (depends on tenant)
  2.3 File Upload → 1.3 Backend File Service
  2.4 Integration → ALL above
  2.5 Deployment → ALL above
```

---

## 🚀 NASIL BAŞLARIZ?

**Şimdi yapılacak:** Gün 1, Task 1.1 (TenantMiddleware)

**Sonraki:** Her task bitince bir sonrakine geç

**Süre:** Her task için max 2 saat

---

**ONAY BEKLENIYOR:** Bu plana göre başlayalım mı?
