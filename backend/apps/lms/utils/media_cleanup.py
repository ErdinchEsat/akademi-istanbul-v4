import os
import shutil
from django.core.files.storage import default_storage
from django.conf import settings

def delete_file_by_key(file_key):
    """
    Deletes a file from storage using its key (name).
    Safe for both S3 and Local storage.
    """
    if not file_key:
        return

    try:
        if default_storage.exists(file_key):
            default_storage.delete(file_key)
            print(f"Deleted file key: {file_key}")
    except Exception as e:
        print(f"Error deleting file key {file_key}: {e}")

def delete_directory_by_key(dir_key):
    """
    Deletes a directory (Local) or prefix (S3).
    dir_key should be a relative path/prefix like 'course_videos/hls/my-video/'
    """
    if not dir_key:
        return

    try:
        # 1. Try S3 specific bulk delete (Optimization)
        if hasattr(default_storage, 'bucket'):
            # Assuming django-storages with boto3
            bucket = default_storage.bucket
            # List objects with prefix
            objects_to_delete = []
            for obj in bucket.objects.filter(Prefix=dir_key):
                objects_to_delete.append({'Key': obj.key})
            
            if objects_to_delete:
                # Delete in batches of 1000 (S3 limit)
                for i in range(0, len(objects_to_delete), 1000):
                    batch = objects_to_delete[i:i+1000]
                    bucket.delete_objects(Delete={'Objects': batch})
                print(f"Deleted S3 prefix: {dir_key} ({len(objects_to_delete)} objects)")
            return

        # 2. Fallback for Local Storage
        # Construct full path
        if hasattr(settings, 'MEDIA_ROOT'):
            full_path = os.path.join(settings.MEDIA_ROOT, dir_key)
            if os.path.exists(full_path) and os.path.isdir(full_path):
                shutil.rmtree(full_path)
                print(f"Deleted local directory: {full_path}")
                return
        
        # 3. Generic Fallback (slow, mostly for other storages)
        # default_storage doesn't support directory deletion easily without listing.
        # If we are here, we might leave files if not local and not S3.
        # But per requirements, we target S3/Local.
        pass

    except Exception as e:
        print(f"Error deleting directory key {dir_key}: {e}")

