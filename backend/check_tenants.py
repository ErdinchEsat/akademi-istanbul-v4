import os
import django
import sys

sys.path.append('/app')
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from apps.core.models import Client

print("Existing Clients:")
for c in Client.objects.all():
    print(f"ID: {c.id}, Name: {c.name}, Schema: {c.schema_name}")
