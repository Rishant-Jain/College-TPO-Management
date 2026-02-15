"""
Django admin configuration for drives app.
"""

from django.contrib import admin
from .models import PlacementDrive


@admin.register(PlacementDrive)
class PlacementDriveAdmin(admin.ModelAdmin):
    """Admin for Placement Drive."""
    
    list_display = ['title', 'get_company_name', 'job_type', 'status', 'ctc_range', 'application_deadline', 'created_at']
    list_filter = ['status', 'job_type', 'work_mode', 'created_at']
    search_fields = ['title', 'company__company_profile__company_name', 'location']
    ordering = ['-created_at']
    date_hierarchy = 'created_at'
    
    fieldsets = (
        ('Basic Information', {
            'fields': ('company', 'title', 'description', 'job_type')
        }),
        ('Compensation', {
            'fields': ('ctc_min', 'ctc_max')
        }),
        ('Location & Work Mode', {
            'fields': ('location', 'work_mode')
        }),
        ('Eligibility Criteria', {
            'fields': ('eligibility_criteria', 'required_skills')
        }),
        ('Important Dates', {
            'fields': ('application_deadline', 'drive_date')
        }),
        ('Status', {
            'fields': ('status',)
        }),
        ('Metadata', {
            'fields': ('created_by', 'created_at', 'updated_at')
        }),
    )
    
    readonly_fields = ['created_at', 'updated_at']
    
    def get_company_name(self, obj):
        if hasattr(obj.company, 'company_profile'):
            return obj.company.company_profile.company_name
        return obj.company.email
    get_company_name.short_description = 'Company'
    
    def ctc_range(self, obj):
        return f"₹{obj.ctc_min} - ₹{obj.ctc_max} LPA"
    ctc_range.short_description = 'CTC Range'
