"""
Application tracking models for TPO Portal.
"""

from django.db import models
from django.utils import timezone
from django.conf import settings
from apps.drives.models import PlacementDrive


class Application(models.Model):
    """Student application to placement drives."""
    
    STATUS_CHOICES = [
        ('APPLIED', 'Applied'),
        ('SHORTLISTED', 'Shortlisted'),
        ('REJECTED', 'Rejected'),
        ('SELECTED', 'Selected'),
        ('WITHDRAWN', 'Withdrawn'),
    ]
    
    student = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='applications',
        limit_choices_to={'role': 'STUDENT'}
    )
    drive = models.ForeignKey(
        PlacementDrive,
        on_delete=models.CASCADE,
        related_name='applications'
    )
    
    # Application details
    applied_at = models.DateTimeField(default=timezone.now)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='APPLIED')
    is_eligible = models.BooleanField(default=True, help_text="Auto-calculated based on eligibility criteria")
    cover_letter = models.TextField(blank=True, null=True)
    
    # Metadata
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'applications'
        verbose_name = 'Application'
        verbose_name_plural = 'Applications'
        ordering = ['-applied_at']
        unique_together = [['student', 'drive']]  # Prevent duplicate applications
        indexes = [
            models.Index(fields=['student', '-applied_at']),
            models.Index(fields=['drive', 'status']),
        ]
    
    def __str__(self):
        student_name = "Unknown"
        if hasattr(self.student, 'student_profile'):
            student_name = self.student.student_profile.full_name
        return f"{student_name} - {self.drive.title} ({self.status})"
    
    def save(self, *args, **kwargs):
        """Override save to check eligibility before saving."""
        if not self.pk:  # Only on creation
            self.is_eligible = self.check_eligibility()
        super().save(*args, **kwargs)
    
    def check_eligibility(self):
        """Check if student meets eligibility criteria for the drive."""
        if not hasattr(self.student, 'student_profile'):
            return False
        
        profile = self.student.student_profile
        criteria = self.drive.eligibility_criteria
        
        # Check CGPA
        min_cgpa = criteria.get('min_cgpa', 0)
        if profile.cgpa < min_cgpa:
            return False
        
        # Check department
        allowed_departments = criteria.get('allowed_departments', [])
        if allowed_departments and profile.department not in allowed_departments:
            return False
        
        # Check program
        allowed_programs = criteria.get('allowed_programs', [])
        if allowed_programs and profile.program not in allowed_programs:
            return False
        
        # Check batch
        allowed_batches = criteria.get('allowed_batches', [])
        if allowed_batches and profile.batch not in allowed_batches:
            return False
        
        # Check verification status
        if profile.verification_status != 'VERIFIED':
            return False
        
        return True
