# ⚡ 2 GÜNLÜK ACİL AKSİYON PLANI (Gerçek Eksikler)

**Tarih:** 30 Kasım 2024  
**Hedef:** Sadece YETERSİZ/EKSİK olanlar

---

## ✅ ZATEN VAR (Dokunma!)

- ✅ Course model (apps/lms/models.py)
- ✅ Celery setup (config/celery.py)
- ✅ Taskslar (apps/lms/tasks.py)
- ✅ Superadmin API (8 endpoint)
- ✅ JWT Auth
- ✅ Database (PostgreSQL)

---

## ❌ EKSİK (Şimdi yapılacak - 2 gün)

### 🔴 Kritik (GÜN 1 - 8 saat)

#### 1. Tenant Isolation ❌ YOK
**Durum:** Course/Module/Lesson'da `tenant_id` field YOK!

```python
# apps/lms/models.py - Bu field'lar EKSİK:
class Course(models.Model):
    # tenant = models.ForeignKey(...)  ← YOK!
```

**Yapılacak:**
- [ ] Migration: tenant_id ekle (Course, Module, Lesson...)
- [ ] Middleware: request.tenant set et
- [ ] Views: tenant filter ekle

**Süre:** 3 saat

---

#### 2. RBAC (Role-Based Access) ❌ YOK
**Durum:** Teacher/Student kontrolü YOK!

```python
# Şu an herkes her şeyi yapabilir! ❌
```

**Yapılacak:**
- [ ] Role model (apps/core/models.py)
- [ ] Permission decorator
- [ ] View permission checks

**Süre:** 2 saat

---

#### 3. File Delete Cascade ❌ EKSİK
**Durum:** DB siliniyor ama S3'ten silinmiyor!

**Yapılacak:**
- [ ] Soft delete pattern
- [ ] Background job (delete_file_task)
- [ ] S3 cleanup

**Süre:** 2 saat

---

#### 4. Multi-Tenant Routing ❌ YOK
**Durum:** Subdomain bazlı tenant yok!

**Yapılacak:**
- [ ] Tenant resolver (subdomain)
- [ ] Middleware tenant set
- [ ] Test: tenant1.localhost vs tenant2.localhost

**Süre:** 1 saat

---

### 🟡 Orta (GÜN 2 - 4 saat)

#### 5. Frontend Tenant Context ❌ YOK
**Yapılacak:**
- [ ] TenantContext provider
- [ ] Header: X-Tenant-ID

**Süre:** 1 saat

---

#### 6. Permission Guards (Frontend) ❌ YOK
**Yapılacak:**
- [ ] usePermission hook
- [ ] <CanAccess> component

**Süre:** 1 saat

---

#### 7. Integration Test ❌ YOK
**Yapılacak:**
- [ ] Tenant A → Tenant B göremiyor test
- [ ] Teacher → Course create yapamıyor test

**Süre:** 2 saat

---

## 📋 SIRALI TASK LİSTESİ (Priority Order)

```
GÜN 1:
  08:00-11:00 → Task 1: Tenant Isolation (migration + middleware)
  11:00-13:00 → Task 2: RBAC (models + decorator)
  13:00-14:00 → ÖĞLE ARASI
  14:00-16:00 → Task 3: File Delete Cascade
  16:00-17:00 → Task 4: Multi-Tenant Routing

GÜN 2:
  08:00-09:00 → Task 5: Frontend Tenant Context
  09:00-10:00 → Task 6: Permission Guards
  10:00-12:00 → Task 7: Integration Tests
  12:00-14:00 → BUFFER (sorun çıkarsa)
```

---

## 🎯 2 GÜN SONUNDA OLMASI GEREKENLER

1. ✅ Tenant A, Tenant B'yi GÖREMİYOR
2. ✅ Teacher, course OLUŞTURAMIYOR
3. ✅ Admin, course oluşturabiliyor
4. ✅ File silinince S3'ten de siliniyor
5. ✅ tenant1.localhost ≠ tenant2.localhost

---

**ŞİMDİ:** Task 1 - Tenant Isolation başlayalım mı?
