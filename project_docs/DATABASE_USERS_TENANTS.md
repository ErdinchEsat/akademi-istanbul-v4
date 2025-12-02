# Database Users & Tenants Report

**Generated:** 2025-11-30 17:16:00  
**Environment:** Development

---

## 📊 Summary

- **Total Tenants:** 7
- **Total Users:** 10
- **Active Tenants:** 5 (with users)

---

## 🏢 Tenants

| ID | Name | Schema | Created | User Count |
|----|------|--------|---------|------------|
| 1 | **Public Tenant** (Akademi İstanbul) | `public` | 2025-11-24 | 5 👥👥 |
| 2 | Test Tenant | `test_tenant` | 2025-11-25 | 0 |
| 4 | Kadıköy Akademi | `kadikoy` | 2025-11-30 | 1 👤 |
| 5 | mahmut | `mahmut` | 2025-11-30 | 1 👤 |
| 6 | Ümraniye Akademi | `umraniye` | 2025-11-30 | 1 👤 |
| 7 | Beşiktaş Akademi | `besiktas` | 2025-11-30 | 1 👤 |
| 8 | Şişli Akademi | `sisli` | 2025-11-30 | 1 👤 |

---

## 👥 Users by Tenant

### Public Tenant (Akademi İstanbul) - 5 users

| Username | Email | Role | Active | Joined |
|----------|-------|------|--------|--------|
| admin | admin@example.com | ADMIN | ✅ | 2025-11-25 |
| test_tenant_admin | admin@test.com | TENANT_ADMIN | ✅ | 2025-11-25 |
| **estolock** | **erdinc.esat@hotmail.com** | **INSTRUCTOR** | ✅ | - |
| lms_test_instructor | instructor@test.com | INSTRUCTOR | ✅ | 2025-11-25 |
| ahmet | - | STUDENT | ✅ | 2025-11-26 |

### Kadıköy Akademi - 1 user

| Username | Email | Role | Active | Joined |
|----------|-------|------|--------|--------|
| kadikoyadmin | kadikoyadmin@localhost | TENANT_ADMIN | ✅ | 2025-11-30 |

### mahmut - 1 user

| Username | Email | Role | Active | Joined |
|----------|-------|------|--------|--------|
| mahmutadmin | mahmutadmin@localhost | TENANT_ADMIN | ✅ | 2025-11-30 |

### Ümraniye Akademi - 1 user

| Username | Email | Role | Active | Joined |
|----------|-------|------|--------|--------|
| umraniyeadmin | umraniyeadmin@localhost | TENANT_ADMIN | ✅ | 2025-11-30 |

### Beşiktaş Akademi - 1 user

| Username | Email | Role | Active | Joined |
|----------|-------|------|--------|--------|
| besiktasadmin | besiktasadmin@localhost | TENANT_ADMIN | ✅ | 2025-11-30 |

### Şişli Akademi - 1 user

| Username | Email | Role | Active | Joined |
|----------|-------|------|--------|--------|
| sisliadmin | sisliadmin@localhost | TENANT_ADMIN | ✅ | 2025-11-30 |

---

## 📈 Statistics

### Users by Role
- **ADMIN:** 1 (Super Admin)
- **TENANT_ADMIN:** 6 (Academy Admins)  
- **INSTRUCTOR:** 2 (**estolock**, lms_test_instructor)
- **STUDENT:** 1 (ahmet)

### Tenant Distribution  
- **Public Tenant:** 50% (5/10 users)
- **District Academies:** 50% (5/10 users)

---

## 🔍 Key Findings

### ✅ Good
1. All users now have tenant assignments (no orphaned users)
2. Each district academy has an admin user
3. Main tenant (Public) has diverse user roles for testing

### ⚠️ Notes
1. **Test Tenant** has no users (can be removed)
2. **mahmut** tenant naming inconsistent (should be "Mahmut Akademi")
3. All users are active - no inactive/suspended users yet

---

## 🎯 Tenant Isolation Status

### Current Setup
- ✅ All users assigned to tenants
- ✅ Multi-tenant structure in place
- ⚠️ Course tenant isolation incomplete (migration issue)

### Next Steps
1. Fix migration 0006 (thumbnail column missing)
2. Assign existing courses to Public Tenant
3. Test cross-tenant isolation
4. Verify instructors can only see their tenant's courses
