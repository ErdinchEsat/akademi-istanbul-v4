import os
from django.db.models.signals import post_delete, pre_save
from django.dispatch import receiver
from django.db import transaction
from django.conf import settings
from .models import Course, VideoLesson, DocumentLesson
from .tasks import cleanup_media_files_task

@receiver(post_delete, sender=Course)
def course_post_delete(sender, instance, **kwargs):
    """Delete course image when course is deleted"""
    if instance.image:
        transaction.on_commit(
            lambda: cleanup_media_files_task.delay(file_keys=[instance.image.name])
        )

@receiver(pre_save, sender=Course)
def course_pre_save(sender, instance, **kwargs):
    """Delete old course image when image is updated"""
    if not instance.pk:
        return
    
    try:
        old_instance = Course.objects.get(pk=instance.pk)
        if old_instance.image and old_instance.image != instance.image:
            transaction.on_commit(
                lambda: cleanup_media_files_task.delay(file_keys=[old_instance.image.name])
            )
    except Course.DoesNotExist:
        pass

@receiver(post_delete, sender=DocumentLesson)
def document_lesson_post_delete(sender, instance, **kwargs):
    """Delete document file when lesson is deleted"""
    if instance.file:
        transaction.on_commit(
            lambda: cleanup_media_files_task.delay(file_keys=[instance.file.name])
        )

@receiver(pre_save, sender=DocumentLesson)
def document_lesson_pre_save(sender, instance, **kwargs):
    """Delete old document file when file is updated"""
    if not instance.pk:
        return
        
    try:
        old_instance = DocumentLesson.objects.get(pk=instance.pk)
        if old_instance.file and old_instance.file != instance.file:
            transaction.on_commit(
                lambda: cleanup_media_files_task.delay(file_keys=[old_instance.file.name])
            )
    except DocumentLesson.DoesNotExist:
        pass

def get_hls_directory_key(video_key):
    """Helper to get HLS directory key (prefix) from video key"""
    if not video_key:
        return None
    # Assuming video_key is like 'course_videos/raw/video.mp4'
    # HLS dir is 'course_videos/hls/video/'
    file_name = os.path.splitext(os.path.basename(video_key))[0]
    return f"course_videos/hls/{file_name}/"

@receiver(post_delete, sender=VideoLesson)
def video_lesson_post_delete(sender, instance, **kwargs):
    """Delete video source file and HLS directory when lesson is deleted"""
    keys_to_delete = []
    dirs_to_delete = []
    
    if instance.source_file:
        keys_to_delete.append(instance.source_file.name)
        hls_key = get_hls_directory_key(instance.source_file.name)
        if hls_key:
            dirs_to_delete.append(hls_key)
            
    if keys_to_delete or dirs_to_delete:
        transaction.on_commit(
            lambda: cleanup_media_files_task.delay(
                file_keys=keys_to_delete, 
                dir_keys=dirs_to_delete
            )
        )

@receiver(pre_save, sender=VideoLesson)
def video_lesson_pre_save(sender, instance, **kwargs):
    """Delete old video source file and HLS directory when file is updated"""
    if not instance.pk:
        return
        
    try:
        old_instance = VideoLesson.objects.get(pk=instance.pk)
        if old_instance.source_file and old_instance.source_file != instance.source_file:
            keys_to_delete = [old_instance.source_file.name]
            dirs_to_delete = []
            
            hls_key = get_hls_directory_key(old_instance.source_file.name)
            if hls_key:
                dirs_to_delete.append(hls_key)
                
            transaction.on_commit(
                lambda: cleanup_media_files_task.delay(
                    file_keys=keys_to_delete, 
                    dir_keys=dirs_to_delete
                )
            )
    except VideoLesson.DoesNotExist:
        pass
