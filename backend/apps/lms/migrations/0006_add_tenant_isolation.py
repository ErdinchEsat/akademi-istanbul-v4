# Generated migration for adding tenant isolation to courses
# Akademi Kuralları compliance: Tenant isolation mandatory

from django.db import migrations, models
import django.db.models.deletion
import uuid


def assign_courses_to_public_tenant(apps, schema_editor):
    """
    Data migration: Assign all existing courses to public tenant
    """
    Course = apps.get_model('lms', 'Course')
    Client = apps.get_model('core', 'Client')
    
    try:
        public_tenant = Client.objects.get(schema_name='public')
        Course.objects.all().update(tenant=public_tenant)
    except Client.DoesNotExist:
        # If no public tenant, get first tenant
        first_tenant = Client.objects.first()
        if first_tenant:
            Course.objects.all().update(tenant=first_tenant)


class Migration(migrations.Migration):

    dependencies = [
        ('lms', '0005_alter_documentlesson_file_and_more'),
        ('core', '0001_initial'),
    ]

    operations = [
        # Step 1: Add tenant field as nullable first
        migrations.AddField(
            model_name='course',
            name='tenant',
            field=models.ForeignKey(
                null=True,
                on_delete=django.db.models.deletion.CASCADE,
                related_name='courses',
                to='core.client',
                help_text='Academy this course belongs to'
            ),
        ),
        # Step 2: Migrate existing data
        migrations.RunPython(assign_courses_to_public_tenant, migrations.RunPython.noop),
        # Step 3: Make tenant field non-nullable
        migrations.AlterField(
            model_name='course',
            name='tenant',
            field=models.ForeignKey(
                on_delete=django.db.models.deletion.CASCADE,
                related_name='courses',
                to='core.client',
                help_text='Academy this course belongs to'
            ),
        ),
        # Step 4: Add new fields
        migrations.AddField(
            model_name='course',
            name='thumbnail',
            field=models.URLField(blank=True, max_length=500),
        ),
        migrations.AddField(
            model_name='course',
            name='level',
            field=models.CharField(
                choices=[
                    ('BEGINNER', 'Başlangıç'),
                    ('INTERMEDIATE', 'Orta'),
                    ('ADVANCED', 'İleri')
                ],
                default='BEGINNER',
                max_length=20
            ),
        ),
        migrations.AddField(
            model_name='course',
            name='language',
            field=models.CharField(default='tr', max_length=10),
        ),
        migrations.AddField(
            model_name='course',
            name='duration_minutes',
            field=models.IntegerField(default=0, help_text='Estimated duration in minutes'),
        ),
        migrations.AddField(
            model_name='course',
            name='published_at',
            field=models.DateTimeField(blank=True, null=True),
        ),
        # Step 5: Add indexes for performance
        migrations.AddIndex(
            model_name='course',
            index=models.Index(fields=['tenant', 'is_published'], name='lms_course_tenant_pub_idx'),
        ),
        migrations.AddIndex(
            model_name='course',
            index=models.Index(fields=['tenant', 'instructor'], name='lms_course_tenant_inst_idx'),
        ),
    ]
