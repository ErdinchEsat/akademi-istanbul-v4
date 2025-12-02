# 🎛️ Superadmin Panel - Frontend Implementation Plan

> **Amaç:** Sistem yöneticisi için akademileri yönetme, izleme ve analiz etme paneli  
> **Framework:** React + TypeScript + Tailwind CSS  
> **Tasarım Dili:** Mevcut Akademi İstanbul UI/UX standartları

---

## 📋 Özellikler Özeti

- ✅ Akademi oluşturma wizard
- ✅ Akademi listesi ve yönetimi
- ✅ İstatistikler dashboard (öğrenci, öğretmen, yönetici sayıları)
- ✅ Canlı dersler monitoring
- ✅ Tüm dersler görüntüleme
- ✅ Filtreleme ve arama
- ✅ Log takibi (audit trail)
- ✅ Real-time analytics
- ✅ **Öğretmen yetkilendirme** (Ana Akademi İstanbul - içerik onayı)

---

## 🎨 UI Component Hierarchy

```
SuperadminLayout
├── Sidebar (Navigation)
│   ├── Dashboard
│   ├── Akademiler
│   ├── Canlı Dersler
│   ├── Tüm Dersler
│   ├── Kullanıcılar
│   ├── Öğretmen Yönetimi
│   └── Loglar
│
├── TopBar
│   ├── Search Global
│   ├── Notifications
│   └── User Menu
│
└── Content Area
    ├── Dashboard Page
    ├── Academies Page
    ├── Live Classes Page
    ├── All Lessons Page
    ├── Users Page
    └── Logs Page
```

---

## 📦 Component Breakdown

### Phase 1: Layout & Navigation ✅ TAMAMLANDI

- [x] **1.1** SuperadminLayout component
  - [x] Responsive sidebar (collapsible)
  - [x] TopBar with search
  - [x] Breadcrumb navigation ✅ YENİ
  - [x] User profile dropdown

- [x] **1.2** Sidebar Navigation
  - [x] Dashboard link (/)
  - [x] Akademiler link (/academies)
  - [x] Canlı Dersler link (/live-classes)
  - [x] Tüm Dersler link (/lessons)
  - [x] Kullanıcılar link (/users)
  - [x] Öğretmen Yönetimi link (/teacher-management)
  - [x] Loglar link (/logs)
  - [x] Active state highlighting
  - [x] Icon integration (Lucide icons)

### Phase 2: Dashboard (Ana Sayfa) ✅ TAMAMLANDI (KPI Cards)

- [x] **2.1** KPI Cards (4 cards)
  - [x] Total Academies card
    - [x] Icon + Number
    - [x] Trend indicator (↑ 12% this month)
    - [ ] Click → Navigate to Academies page
  - [x] Total Students card
    - [x] Aggregated from all academies
    - [ ] Breakdown: Active vs Inactive
  - [x] Total Teachers card
    - [x] Online/Offline indicator
  - [x] Active Live Classes card
    - [x] Currently ongoing count
    - [ ] Click → Navigate to Live Classes

- [ ] **2.2** Charts Section (Backend gerekli)
  - [ ] Academy Growth Chart (Line chart)
    - [ ] X-axis: Last 6 months
    - [ ] Y-axis: Academy count
  - [ ] User Distribution Chart (Pie chart)
    - [ ] Students, Teachers, Admins
  - [ ] Course Completion Rate (Bar chart)
    - [ ] Per academy comparison

- [ ] **2.3** Recent Activity Feed (Backend gerekli)
  - [ ] Latest academy creations
  - [ ] Latest user signups
  - [ ] Latest course publishes
  - [ ] Live class starts/ends
  - [ ] Real-time updates (WebSocket or polling)

- [ ] **2.4** Quick Actions
  - [ ] "Yeni Akademi Oluştur" button
  - [ ] "Toplu Bildirim Gönder" button
  - [ ] "Sistem Raporu Al" button

### Phase 3: Akademiler (Academies) Page ✅ TAMAMLANDI (Grid View)

- [x] **3.1** Header Section
  - [x] Page title: "Akademiler"
  - [x] "+ Yeni Akademi" button (opens wizard)
  - [x] Total count badge

- [x] **3.2** Filters & Search
  - [x] Search box (by name, subdomain)
  - [x] Status filter (Active, Inactive, Suspended)
  - [ ] Creation date range picker
  - [x] Sort dropdown (Name, Date, Student count)

- [x] **3.3** Academies Table/Grid
  - [x] Grid view toggle (cards vs table)
  - [x] Academy Card:
    - [x] Logo thumbnail
    - [x] Academy name
    - [x] Subdomain (academy.yourdomain.com)
    - [x] Student count badge
    - [x] Teacher count badge
    - [x] Admin count badge
    - [x] Status indicator (dot: green/red/yellow)
    - [x] Action menu (Edit, View Details, Suspend, Delete)
  - [x] Pagination (10/25/50 per page) ✅ YENİ

- [ ] **3.4** Academy Details Modal (Sonraki phase)
  - [ ] Open on "View Details"
  - [ ] Tabs:
    - [ ] Overview (stats, creation date, billing)
    - [ ] Users (students, teachers, admins list)
    - [ ] Courses (published/draft courses)
    - [ ] Activity (recent actions)
  - [ ] "Akademiye Git" button (tenant switch or new tab)

### Phase 4: Akademi Oluşturma Wizard

- [ ] **4.1** Wizard Modal Component
  - [ ] Multi-step progress bar (4 steps)
  - [ ] Next/Previous/Cancel buttons
  - [ ] Form validation per step

- [ ] **4.2** Step 1: Temel Bilgiler
  - [ ] Akademi adı (text input)
  - [ ] Subdomain (text input + availability check)
    - [ ] Real-time validation (debounced API call)
    - [ ] Format: `subdomain.yourdomain.com`
    - [ ] Success/error indicator
  - [ ] Açıklama (textarea, optional)

- [ ] **4.3** Step 2: Branding
  - [ ] Logo upload (drag & drop + file picker)
    - [ ] Preview thumbnail
    - [ ] Max 2MB validation
  - [ ] Primary color picker
  - [ ] Secondary color picker
  - [ ] Preview card (shows logo + colors)

- [ ] **4.4** Step 3: Admin Kullanıcı
  - [ ] Email (text input + email validation)
  - [ ] Ad (text input)
  - [ ] Soyad (text input)
  - [ ] Şifre (auto-generate + show/hide toggle)
  - [ ] "Email gönder" checkbox (send welcome email)

- [ ] **4.5** Step 4: Onay & Özet
  - [ ] All entered data review
  - [ ] Edit buttons for each section
  - [ ] "Akademi Oluştur" button
  - [ ] Loading state during creation
  - [ ] Success/error toast

### Phase 5: Canlı Dersler (Live Classes) Page ✅ TAMAMLANDI (Grid View)

- [x] **5.1** Header
  - [x] Page title: "Canlı Dersler"
  - [x] Live indicator (🔴 CANLI: X ders)
  - [x] Refresh button

- [ ] **5.2** Filters (Backend gerekli)
  - [ ] Academy filter (multi-select dropdown)
  - [ ] Teacher filter (autocomplete)
  - [ ] Status filter (Ongoing, Scheduled, Ended)
  - [ ] Date range picker

- [x] **5.3** Live Classes Grid
  - [x] Card per live class:
    - [x] 🔴 Live badge (if ongoing)
    - [x] Class title
    - [x] Academy name badge
    - [ ] Teacher name + avatar
    - [x] Start time / Duration
    - [x] Participants count (X/100)
    - [x] "İzle" button (join as observer)
    - [ ] "Detaylar" button

- [ ] **5.4** Live Class Details Modal (Sonraki phase)
  - [ ] Session info (title, teacher, academy)
  - [ ] Participant list (students currently watching)
  - [ ] Chat messages (read-only)
  - [ ] Recording status
  - [ ] "Dersi Sonlandır" button (emergency stop)

### Phase 6: Tüm Dersler (All Lessons) Page ✅ TABLE STRUCTURE TAMAMLANDI

- [x] **6.1** Header
  - [x] Page title: "Tüm Dersler"
  - [x] Total lessons count

- [x] **6.2** Advanced Filters
  - [ ] Academy filter (multi-select)
  - [ ] Course filter (autocomplete)
  - [x] Lesson type (Video, Document, Quiz, Live, Assignment)
  - [x] Status (Published, Draft, Processing)
  - [x] Search by title

- [x] **6.3** Lessons Table
  - [x] Columns:
    - [x] Lesson title
    - [x] Type icon
    - [x] Course name
    - [x] Academy name
    - [x] Created by (teacher)
    - [x] Status badge
    - [x] Views/Completions
    - [x] Actions (View, Edit, Delete)
  - [x] Sortable columns
  - [x] Pagination ✅ YENİ

- [ ] **6.4** Lesson Preview Modal (Backend gerekli)
  - [ ] Video player (if video lesson)
  - [ ] Document viewer (if document lesson)
  - [ ] Quiz preview (if quiz)
  - [ ] Metadata (duration, file size, etc.)

### Phase 7: Kullanıcılar (Users) Page ✅ TAMAMLANDI (Table View)

- [x] **7.1** User Statistics Cards
  - [x] Total Students
  - [x] Total Teachers
  - [x] Total Academy Admins
  - [x] Active today

- [x] **7.2** Filters
  - [ ] Academy filter
  - [x] Role filter (Student, Teacher, Admin)
  - [x] Status filter (Active, Inactive, Suspended)
  - [x] Search by name/email

- [x] **7.3** Users Table
  - [x] Columns:
    - [x] Avatar + Name
    - [x] Email
    - [x] Role badge
    - [x] Academy name
    - [x] Last login
    - [x] Status indicator
    - [x] Actions (View, Edit, Suspend, Delete)
  - [x] Bulk actions (Suspend selected, Delete selected)

- [ ] **7.4** User Detail Modal (Sonraki phase)
  - [ ] Personal info
  - [ ] Enrolled courses (if student)
  - [ ] Teaching courses (if teacher)
  - [ ] Activity log (last 10 actions)
  - [ ] "Kullanıcıyı Askıya Al" button

### Phase 8: Loglar (Audit Logs) Page ✅ TAMAMLANDI (Table View)

- [x] **8.1** Filters
  - [ ] Date range picker
  - [ ] Academy filter
  - [ ] User filter (who did the action)
  - [x] Action type (Create, Update, Delete, Login, etc.)
  - [x] Search in details (JSON search)

- [x] **8.2** Logs Table
  - [x] Columns:
    - [x] Timestamp
    - [x] User (who)
    - [x] Academy
    - [x] Action type
    - [x] Target (what was affected)
    - [x] IP address
    - [ ] Details (expand/collapse JSON)
  - [x] Export button (CSV/JSON)

- [ ] **8.3** Log Detail Modal (Sonraki phase)
  - [ ] Full JSON view
  - [ ] Syntax highlighting
  - [ ] Copy to clipboard

### Phase 9: Öğretmen Yetkilendirme & İçerik Onayı

> **Not:** Bu sayfa **Ana Akademi İstanbul'un öğretmen onaylama sürecini** yönetir.  
> Ana akademide öğretmenler içerik üretip yayınlayabilir (onay sürecinden geçer).  
> Alt akademilerde bu sistem yoktur, sadece kendi coordinator'ları kurslara içerik ekler.

- [ ] **9.1** Header Section
  - [ ] Page title: "Öğretmen Yönetimi"
  - [ ] Info badge: "Öğretmen başvuruları ve içerik onay sistemi"
  - [ ] Quick stats: Pending approvals, Active teachers, Total content

- [ ] **9.2** Teacher Application Requests
  - [ ] **Başvurular Kartı**
    - [ ] Pending approval count badge
    - [ ] Recent applications list
    - [ ] Quick approve/reject buttons
  
  - [ ] **Application Detail Modal**
    - [ ] Teacher info (name, email, experience)
    - [ ] Portfolio/CV upload preview
    - [ ] Subject areas (multi-select tags)
    - [ ] Sample content (if provided)
    - [ ] "Onayla" button → Grant content creation permission
    - [ ] "Reddet" button → Rejection reason textarea
    - [ ] "Görüşme Planla" button → Schedule interview

- [ ] **9.3** Active Teachers Management
  - [ ] **Filters**
    - [ ] Search by name/email
    - [ ] Subject filter (Matematik, Fizik, etc.)
    - [ ] Status (Active, On Hold, Suspended)
    - [ ] Content approval status (Auto-approved, Requires review)
  
  - [ ] **Teachers Table**
    - [ ] Columns:
      - [ ] Avatar + Name
      - [ ] Email
      - [ ] Subject areas (badges)
      - [ ] Published courses count
      - [ ] Pending content count
      - [ ] Rating (⭐ 4.5/5.0)
      - [ ] Status badge
      - [ ] Actions (View, Edit Permissions, Suspend)
  
  - [ ] **Teacher Detail Modal**
    - [ ] Personal info
    - [ ] Permissions panel:
      - [ ] Can create courses (toggle)
      - [ ] Can create lessons (toggle)
      - [ ] Can create live classes (toggle)
      - [ ] Requires content moderation (toggle)
      - [ ] Max students per course (number input)
    - [ ] Published content list
    - [ ] Pending approvals list
    - [ ] Student reviews & ratings
    - [ ] Revenue statistics (if paid courses)

- [ ] **9.4** Content Approval Queue
  - [ ] **Pending Content Cards**
    - [ ] Content type badge (Course, Lesson, Live Class)
    - [ ] Title + Thumbnail
    - [ ] Teacher name + avatar
    - [ ] Submission date
    - [ ] "İncele" button
    - [ ] Quick actions (Approve ✅, Reject ❌)
  
  - [ ] **Content Review Modal**
    - [ ] Content preview:
      - [ ] Video player (if video)
      - [ ] Document viewer (if PDF)
      - [ ] Course outline (if course)
    - [ ] Quality checklist:
      - [ ] Video quality OK
      - [ ] Audio quality OK
      - [ ] Content accuracy
      - [ ] Appropriate for audience
      - [ ] No copyright violations
    - [ ] Comments/feedback textarea
    - [ ] Approval actions:
      - [ ] "✅ Onayla ve Yayınla" → Publish immediately
      - [ ] "⏸️ Revizyona Gönder" → Request changes
      - [ ] "❌ Reddet" → Reject with reason

- [ ] **9.5** Content Performance Analytics
  - [ ] **Top Performing Teachers**
    - [ ] Ranking table (by views, ratings, completions)
    - [ ] Revenue generated (if applicable)
  
  - [ ] **Content Health Metrics**
    - [ ] Total published content
    - [ ] Average approval time
    - [ ] Rejection rate
    - [ ] Student satisfaction score
  
  - [ ] **Quality Control Dashboard**
    - [ ] Flagged content (student reports)
    - [ ] Low-rated content (< 3 stars)
    - [ ] Compliance issues

- [ ] **9.6** Bulk Actions & Automation
  - [ ] "Toplu Onay" button (approve multiple selected)
  - [ ] "Otomatik Onay Kuralları" settings:
    - [ ] Auto-approve for trusted teachers (x+ rating)
    - [ ] Auto-flag for new teachers
    - [ ] Keyword-based auto-review
  
  - [ ] "Bildirim Şablonları":
    - [ ] Approval email template
    - [ ] Rejection email template
    - [ ] Revision request template

- [ ] **9.7** Teacher Performance Tracking
  - [ ] **Individual Teacher Dashboard**
    - [ ] Content creation timeline
    - [ ] Approval history (approved vs rejected)
    - [ ] Student enrollment trends
    - [ ] Revenue share (if paid)
    - [ ] Performance goals & milestones

  - [ ] **Warnings & Violations**
    - [ ] Copyright strike counter
    - [ ] Quality warning history
    - [ ] Student complaint log
    - [ ] Auto-suspension on 3 strikes



---

## 🎨 Design System Integration

### Color Palette (Mevcut tasarımdan)
```
Primary: Indigo-600 (#4F46E5)
Secondary: Purple-600 (#9333EA)
Success: Green-600 (#10B981)
Warning: Yellow-500 (#F59E0B)
Danger: Red-600 (#DC2626)
Background: Slate-50 (#F8FAFC)
Card: White with border
Text: Slate-900
```

### Typography
```
Headings: font-bold, text-slate-900
Body: text-slate-700
Labels: text-sm, text-slate-600
```

### Components (Reuse existing)
```tsx
// Import from existing codebase
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Table } from '@/components/ui/Table';
```

---

## 🔌 API Integration Points

### Endpoints (Backend will provide)

```typescript
// Academies
GET    /api/v1/admin/academies/
POST   /api/v1/admin/academies/
GET    /api/v1/admin/academies/:id/
PATCH  /api/v1/admin/academies/:id/
DELETE /api/v1/admin/academies/:id/
GET    /api/v1/admin/academies/:id/stats/

// Live Classes
GET    /api/v1/admin/live-classes/
GET    /api/v1/admin/live-classes/ongoing/

// Lessons
GET    /api/v1/admin/lessons/

// Users
GET    /api/v1/admin/users/
PATCH  /api/v1/admin/users/:id/suspend/

// Logs
GET    /api/v1/admin/audit-logs/

// Dashboard Stats
GET    /api/v1/admin/dashboard/stats/

// Teacher Management (Ana Akademi only)
GET    /api/v1/admin/teachers/applications/       // Pending applications
POST   /api/v1/admin/teachers/applications/:id/approve/
POST   /api/v1/admin/teachers/applications/:id/reject/
GET    /api/v1/admin/teachers/                    // Active teachers
GET    /api/v1/admin/teachers/:id/
PATCH  /api/v1/admin/teachers/:id/permissions/    // Update permissions
PATCH  /api/v1/admin/teachers/:id/suspend/

// Content Approval
GET    /api/v1/admin/content-queue/                // Pending content
GET    /api/v1/admin/content-queue/:id/
POST   /api/v1/admin/content-queue/:id/approve/
POST   /api/v1/admin/content-queue/:id/reject/
POST   /api/v1/admin/content-queue/:id/request-revision/

// Teacher Analytics
GET    /api/v1/admin/teachers/analytics/top-performers/
GET    /api/v1/admin/teachers/:id/performance/
```

---

## 📱 Responsive Design

- [ ] **Desktop (≥1024px)**
  - [ ] Full sidebar visible
  - [ ] Multi-column layouts
  - [ ] All filters visible

- [ ] **Tablet (768px-1023px)**
  - [ ] Collapsible sidebar
  - [ ] 2-column grid max
  - [ ] Collapsed filters (expandable)

- [ ] **Mobile (≤767px)**
  - [ ] Bottom navigation bar
  - [ ] Single column
  - [ ] Simplified tables (card view)

---

## 🔐 Security & Permissions

- [ ] **Route Guards**
  - [ ] Check `isSuperAdmin` flag
  - [ ] Redirect to 403 if unauthorized

- [ ] **Component-level checks**
  - [ ] Hide sensitive actions for non-superadmin
  - [ ] Disable buttons based on permissions

---

## 🧪 Testing Checklist

- [ ] **Unit Tests**
  - [ ] Component rendering tests
  - [ ] Form validation tests
  - [ ] Filter logic tests

- [ ] **Integration Tests**
  - [ ] API call mocking
  - [ ] Wizard flow completion
  - [ ] Table filtering & sorting

- [ ] **E2E Tests**
  - [ ] Full academy creation flow
  - [ ] User suspend/unsuspend
  - [ ] Log export

---

## 📦 File Structure

```
frontend/src/features/admin/
├── components/
│   ├── SuperadminLayout.tsx
│   ├── AcademyCard.tsx
│   ├── AcademyWizard.tsx
│   ├── LiveClassCard.tsx
│   ├── LessonPreview.tsx
│   ├── UserTable.tsx
│   ├── LogEntry.tsx
│   ├── StatCard.tsx
│   ├── TeacherApplicationCard.tsx      // NEW
│   ├── TeacherApprovalModal.tsx        // NEW
│   ├── ContentReviewModal.tsx          // NEW
│   └── TeacherPermissionsPanel.tsx     // NEW
│
├── pages/
│   ├── Dashboard.tsx
│   ├── Academies.tsx
│   ├── LiveClasses.tsx
│   ├── AllLessons.tsx
│   ├── Users.tsx
│   ├── AuditLogs.tsx
│   └── TeacherManagement.tsx           // NEW
│
├── hooks/
│   ├── useAcademies.ts
│   ├── useLiveClasses.ts
│   ├── useAdminStats.ts
│   ├── useAuditLogs.ts
│   ├── useTeacherApplications.ts       // NEW
│   ├── useContentQueue.ts              // NEW
│   └── useTeacherPerformance.ts        // NEW
│
├── services/
│   ├── adminService.ts
│   └── teacherManagementService.ts     // NEW
│
└── types/
    ├── admin.ts
    └── teacher.ts                       // NEW
```

---

## 🚀 Implementation Timeline

### Week 1: Foundation
- [x] Layout & Navigation (Phase 1)
- [x] Dashboard skeleton (Phase 2)

### Week 2: Core Features
- [ ] Academies page (Phase 3)
- [ ] Academy creation wizard (Phase 4)

### Week 3: Monitoring
- [ ] Live classes page (Phase 5)
- [ ] All lessons page (Phase 6)

### Week 4: Management & Polish
- [ ] Users page (Phase 7)
- [ ] Audit logs (Phase 8)
- [ ] Responsive design
- [ ] Testing

### Week 5: Teacher Management (Ana Akademi)
- [ ] Teacher authorization (Phase 9.1-9.3)
- [ ] Content approval queue (Phase 9.4)
- [ ] Performance analytics (Phase 9.5-9.7)

---

## ✅ Definition of Done

- [ ] All pages implemented and functional
- [ ] Responsive on desktop, tablet, mobile
- [ ] API integration complete
- [ ] Error handling implemented
- [ ] Loading states implemented
- [ ] Form validations working
- [ ] Filters working correctly
- [ ] Export functionality working
- [ ] Unit tests ≥80% coverage
- [ ] E2E tests for critical flows
- [ ] Accessibility checks passed
- [ ] Code review completed

---

## 📊 Success Metrics

**Performance:**
- [ ] Page load < 2s
- [ ] Filter response < 500ms
- [ ] Table render 1000 rows < 1s

**UX:**
- [ ] Academy creation < 2 minutes
- [ ] Find specific user < 30 seconds
- [ ] Export logs < 5 seconds

**Adoption:**
- [ ] 100% superadmin tasks doable via panel
- [ ] 0 Django admin usage for tenant management

---

**Next Step:** Implement Phase 1 (Layout & Navigation) → 4 hours
