"""
Django admin configuration for accounts app.
"""

from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from .models import User, StudentProfile, CompanyProfile, CoordinatorProfile


@admin.register(User)
class UserAdmin(BaseUserAdmin):
    """Custom admin for User model."""
    
    list_display = ['email', 'role', 'is_active', 'is_staff', 'created_at']
    list_filter = ['role', 'is_active', 'is_staff', 'created_at']
    search_fields = ['email']
    ordering = ['-created_at']
    
    fieldsets = (
        (None, {'fields': ('email', 'password')}),
        ('Personal Info', {'fields': ('role',)}),
        ('Permissions', {'fields': ('is_active', 'is_staff', 'is_superuser', 'groups', 'user_permissions')}),
        ('Important dates', {'fields': ('last_login', 'created_at', 'updated_at')}),
    )
    
    add_fieldsets = (
        (None, {
            'classes': ('wide',),
            'fields': ('email', 'role', 'password1', 'password2'),
        }),
    )
    
    readonly_fields = ['created_at', 'updated_at']


@admin.register(StudentProfile)
class StudentProfileAdmin(admin.ModelAdmin):
    """Admin for Student Profile."""
    
    list_display = ['enrollment_number', 'full_name', 'department', 'batch', 'cgpa', 'verification_status']
    list_filter = ['verification_status', 'department', 'program', 'batch', 'gender']
    search_fields = ['enrollment_number', 'first_name', 'last_name', 'user__email']
    ordering = ['-created_at']
    
    fieldsets = (
        ('User Account', {'fields': ('user',)}),
        ('Personal Information', {
            'fields': ('first_name', 'last_name', 'enrollment_number', 'phone', 'alternate_email', 'date_of_birth', 'gender')
        }),
        ('Academic Information', {
            'fields': ('department', 'program', 'batch', 'cgpa', 'current_semester')
        }),
        ('Documents', {
            'fields': ('profile_picture', 'resume')
        }),
        ('Verification', {
            'fields': ('verification_status', 'verified_by', 'verified_at')
        }),
    )
    
    readonly_fields = ['verified_at', 'created_at', 'updated_at']
    
    def full_name(self, obj):
        return obj.full_name
    full_name.short_description = 'Name'


@admin.register(CompanyProfile)
class CompanyProfileAdmin(admin.ModelAdmin):
    """Admin for Company Profile."""
    
    list_display = ['company_name', 'industry', 'company_size', 'contact_person_name', 'verification_status']
    list_filter = ['verification_status', 'industry', 'company_size']
    search_fields = ['company_name', 'contact_person_name', 'user__email']
    ordering = ['-created_at']
    
    fieldsets = (
        ('User Account', {'fields': ('user',)}),
        ('Company Information', {
            'fields': ('company_name', 'industry', 'company_size', 'website', 'description', 'logo')
        }),
        ('Contact Information', {
            'fields': ('contact_person_name', 'contact_phone')
        }),
        ('Verification', {
            'fields': ('verification_status', 'verified_by', 'verified_at')
        }),
    )
    
    readonly_fields = ['verified_at', 'created_at', 'updated_at']


@admin.register(CoordinatorProfile)
class CoordinatorProfileAdmin(admin.ModelAdmin):
    """Admin for Coordinator Profile."""
    
    list_display = ['full_name', 'employee_id', 'department', 'designation']
    list_filter = ['department']
    search_fields = ['first_name', 'last_name', 'employee_id', 'user__email']
    ordering = ['-created_at']
    
    fieldsets = (
        ('User Account', {'fields': ('user',)}),
        ('Personal Information', {
            'fields': ('first_name', 'last_name', 'phone', 'employee_id')
        }),
        ('Work Information', {
            'fields': ('department', 'designation')
        }),
    )
    
    readonly_fields = ['created_at', 'updated_at']
    
    def full_name(self, obj):
        return obj.full_name
    full_name.short_description = 'Name'
