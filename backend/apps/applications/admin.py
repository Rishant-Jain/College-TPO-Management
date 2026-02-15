"""
Django admin configuration for applications app.
"""

from django.contrib import admin
from .models import Application


@admin.register(Application)
class ApplicationAdmin(admin.ModelAdmin):
    """Admin for Application."""
    
    list_display = ['get_student_name', 'get_drive_title', 'status', 'is_eligible', 'applied_at']
    list_filter = ['status', 'is_eligible', 'applied_at']
    search_fields = [
        'student__student_profile__first_name',
        'student__student_profile__last_name',
        'student__student_profile__enrollment_number',
        'drive__title'
    ]
    ordering = ['-applied_at']
    date_hierarchy = 'applied_at'
    
    fieldsets = (
        ('Application Details', {
            'fields': ('student', 'drive', 'status', 'is_eligible')
        }),
        ('Additional Information', {
            'fields': ('cover_letter',)
        }),
        ('Timestamps', {
            'fields': ('applied_at', 'updated_at')
        }),
    )
    
    readonly_fields = ['applied_at', 'updated_at']
    
    def get_student_name(self, obj):
        if hasattr(obj.student, 'student_profile'):
            return obj.student.student_profile.full_name
        return obj.student.email
    get_student_name.short_description = 'Student'
    
    def get_drive_title(self, obj):
        return obj.drive.title
    get_drive_title.short_description = 'Drive'
