# 📐 Database Şeması (Final)

**Proje:** Akademi Istanbul  
**Database:** PostgreSQL 15  
**Schema Type:** Multi-tenant (Schema-per-tenant)

---

## 🏗️ Core Tables (Public Schema)

### 1. Tenant (Akademiler)
```sql
CREATE TABLE tenants (
    id SERIAL PRIMARY KEY,
    schema_name VARCHAR(63) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    subdomain VARCHAR(63) UNIQUE,
    
    -- Status
    is_core BOOLEAN DEFAULT FALSE,
    status VARCHAR(20) DEFAULT 'active',
    
    -- Branding
    logo VARCHAR(500),
    primary_color VARCHAR(7),
    
    -- Quotas
    max_users INTEGER DEFAULT 1000,
    max_storage_gb INTEGER DEFAULT 50,
    
    -- Timestamps
    created_at TIMESTAMP DEFAULT NOW(),
    trial_ends_at TIMESTAMP,
    deleted_at TIMESTAMP
);
```

### 2. Users (Tüm Kullanıcılar)
```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    username VARCHAR(150) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    
    first_name VARCHAR(150),
    last_name VARCHAR(150),
    
    is_active BOOLEAN DEFAULT TRUE,
    is_superuser BOOLEAN DEFAULT FALSE,
    
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    last_login TIMESTAMP
);
```

### 3. Roles & Permissions (RBAC)
```sql
CREATE TABLE roles (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    slug VARCHAR(50) UNIQUE NOT NULL,
    description TEXT
);

CREATE TABLE permissions (
    id SERIAL PRIMARY KEY,
    codename VARCHAR(100) UNIQUE NOT NULL,  -- 'lms.create_course'
    name VARCHAR(255) NOT NULL,
    description TEXT
);

CREATE TABLE role_permissions (
    role_id INTEGER REFERENCES roles(id),
    permission_id INTEGER REFERENCES permissions(id),
    PRIMARY KEY (role_id, permission_id)
);

CREATE TABLE user_roles (
    id SERIAL PRIMARY KEY,
    user_id UUID REFERENCES users(id),
    tenant_id INTEGER REFERENCES tenants(id),
    role_id INTEGER REFERENCES roles(id),
    UNIQUE (user_id, tenant_id, role_id)
);
```

---

## 📚 Tenant-Specific Tables (Per-Tenant Schema)

### 4. Courses
```sql
CREATE TABLE courses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    description TEXT,
    thumbnail VARCHAR(500),
    
    -- Relations
    instructor_id UUID REFERENCES users(id),
    category_id INTEGER,
    
    -- Settings
    level VARCHAR(20),  -- beginner, intermediate, advanced
    language VARCHAR(10) DEFAULT 'tr',
    price DECIMAL(10,2) DEFAULT 0.00,
    
    -- Status
    status VARCHAR(20) DEFAULT 'draft',  -- draft, published, archived
    
    -- Metadata
    duration_minutes INTEGER,
    enrollment_count INTEGER DEFAULT 0,
    
    -- Timestamps
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    created_by UUID REFERENCES users(id),
    deleted_at TIMESTAMP
);
```

### 5. Modules
```sql
CREATE TABLE modules (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
    
    title VARCHAR(255) NOT NULL,
    description TEXT,
    order_index INTEGER NOT NULL,
    
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
```

### 6. Lessons
```sql
CREATE TABLE lessons (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    module_id UUID REFERENCES modules(id) ON DELETE CASCADE,
    
    title VARCHAR(255) NOT NULL,
    description TEXT,
    lesson_type VARCHAR(20) NOT NULL,  -- video, document, quiz, live, assignment
    order_index INTEGER NOT NULL,
    
    -- Content
    content_url VARCHAR(500),  -- S3 URL
    duration_minutes INTEGER,
    
    -- Settings
    is_free BOOLEAN DEFAULT FALSE,
    is_required BOOLEAN DEFAULT TRUE,
    
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    created_by UUID REFERENCES users(id),
    deleted_at TIMESTAMP
);
```

### 7. Enrollments
```sql
CREATE TABLE enrollments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_id UUID REFERENCES courses(id),
    student_id UUID REFERENCES users(id),
    
    -- Progress
    progress_percent INTEGER DEFAULT 0,
    completed_at TIMESTAMP,
    
    -- Payment
    payment_status VARCHAR(20) DEFAULT 'pending',
    payment_amount DECIMAL(10,2),
    
    enrolled_at TIMESTAMP DEFAULT NOW(),
    
    UNIQUE (course_id, student_id)
);
```

### 8. Assignments
```sql
CREATE TABLE assignments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    lesson_id UUID REFERENCES lessons(id) ON DELETE CASCADE,
    
    title VARCHAR(255) NOT NULL,
    description TEXT,
    instructions TEXT,
    
    -- Settings
    max_points INTEGER DEFAULT 100,
    due_date TIMESTAMP,
    
    -- Files
    attachment_url VARCHAR(500),
    
    created_at TIMESTAMP DEFAULT NOW(),
    created_by UUID REFERENCES users(id)
);
```

### 9. Submissions
```sql
CREATE TABLE submissions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    assignment_id UUID REFERENCES assignments(id),
    student_id UUID REFERENCES users(id),
    
    -- Content
    content TEXT,
    file_url VARCHAR(500),
    
    -- Grading
    status VARCHAR(20) DEFAULT 'submitted',  -- submitted, graded
    points_earned INTEGER,
    feedback TEXT,
    graded_by UUID REFERENCES users(id),
    graded_at TIMESTAMP,
    
    submitted_at TIMESTAMP DEFAULT NOW(),
    
    UNIQUE (assignment_id, student_id)
);
```

### 10. Quizzes
```sql
CREATE TABLE quizzes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    lesson_id UUID REFERENCES lessons(id) ON DELETE CASCADE,
    
    title VARCHAR(255) NOT NULL,
    description TEXT,
    
    -- Settings
    time_limit_minutes INTEGER,
    pass_percentage INTEGER DEFAULT 70,
    max_attempts INTEGER DEFAULT 1,
    
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE quiz_questions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    quiz_id UUID REFERENCES quizzes(id) ON DELETE CASCADE,
    
    question_text TEXT NOT NULL,
    question_type VARCHAR(20),  -- multiple_choice, true_false, short_answer
    points INTEGER DEFAULT 1,
    order_index INTEGER,
    
    -- For multiple choice
    options JSONB,  -- ["Option A", "Option B", "Option C"]
    correct_answer TEXT
);
```

---

## 🗄️ Additional Tables

### 11. Files (Metadata)
```sql
CREATE TABLE files (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    filename VARCHAR(255),
    original_filename VARCHAR(255),
    file_type VARCHAR(50),  -- video, document, image
    file_size BIGINT,  -- bytes
    
    -- Storage
    s3_key VARCHAR(500),
    cdn_url VARCHAR(500),
    
    -- Relations
    uploaded_by UUID REFERENCES users(id),
    
    -- Status
    processing_status VARCHAR(20) DEFAULT 'pending',  -- pending, processing, completed, failed
    
    uploaded_at TIMESTAMP DEFAULT NOW(),
    deleted_at TIMESTAMP
);
```

### 12. Notifications
```sql
CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    
    type VARCHAR(50),  -- course_assigned, assignment_graded, etc.
    title VARCHAR(255),
    message TEXT,
    
    -- Links
    action_url VARCHAR(500),
    
    -- Status
    is_read BOOLEAN DEFAULT FALSE,
    read_at TIMESTAMP,
    
    created_at TIMESTAMP DEFAULT NOW()
);
```

### 13. Audit Logs
```sql
CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    
    action VARCHAR(50) NOT NULL,  -- LOGIN, CREATE, UPDATE, DELETE
    resource_type VARCHAR(100),
    resource_id VARCHAR(255),
    
    -- Details
    ip_address INET,
    user_agent TEXT,
    changes JSONB,  -- Before/After
    
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_audit_tenant_action ON audit_logs(user_id, action, created_at DESC);
```

---

## 📊 Indexes & Performance

```sql
-- Courses
CREATE INDEX idx_courses_status ON courses(status) WHERE deleted_at IS NULL;
CREATE INDEX idx_courses_instructor ON courses(instructor_id);

-- Lessons
CREATE INDEX idx_lessons_module ON lessons(module_id, order_index);
CREATE INDEX idx_lessons_type ON lessons(lesson_type);

-- Enrollments
CREATE INDEX idx_enrollments_student ON enrollments(student_id);
CREATE INDEX idx_enrollments_course ON enrollments(course_id);

-- Performance (1M users)
CREATE INDEX idx_users_email ON users(email) WHERE is_active = TRUE;
CREATE INDEX idx_files_status ON files(processing_status) WHERE deleted_at IS NULL;
```

---

## 🔄 Migration Strategy

```bash
# 1. Create public schema tables
python manage.py migrate core

# 2. Create tenant schemas
python manage.py migrate_schemas

# 3. Seed initial data
python manage.py seed_roles
python manage.py create_superuser
```

---

**NOTE:** Şema sürekli güncellenecek, bu final değil!
