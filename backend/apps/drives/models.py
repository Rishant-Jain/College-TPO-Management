"""
Placement Drive models for TPO Portal.
"""

from django.db import models
from django.utils import timezone
from django.conf import settings


class PlacementDrive(models.Model):
    """Placement drive/job posting model."""
    
    JOB_TYPE_CHOICES = [
        ('FULL_TIME', 'Full Time'),
        ('INTERNSHIP', 'Internship'),
        ('BOTH', 'Full Time + Internship'),
    ]
    
    WORK_MODE_CHOICES = [
        ('ONSITE', 'On-site'),
        ('REMOTE', 'Remote'),
        ('HYBRID', 'Hybrid'),
    ]
    
    STATUS_CHOICES = [
        ('DRAFT', 'Draft'),
        ('PUBLISHED', 'Published'),
        ('CLOSED', 'Closed'),
        ('COMPLETED', 'Completed'),
    ]
    
    # Basic Information
    company = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='placement_drives',
        limit_choices_to={'role': 'COMPANY'}
    )
    title = models.CharField(max_length=200)
    description = models.TextField()
    job_type = models.CharField(max_length=20, choices=JOB_TYPE_CHOICES)
    
    # Compensation
    ctc_min = models.DecimalField(max_digits=10, decimal_places=2, help_text="Minimum CTC in LPA")
    ctc_max = models.DecimalField(max_digits=10, decimal_places=2, help_text="Maximum CTC in LPA")
    
    # Location
    location = models.CharField(max_length=200)
    work_mode = models.CharField(max_length=20, choices=WORK_MODE_CHOICES)
    
    # Eligibility Criteria (stored as JSON)
    eligibility_criteria = models.JSONField(
        default=dict,
        help_text="Eligibility criteria: min_cgpa, allowed_departments, allowed_programs, allowed_batches, max_backlogs"
    )
    
    # Skills
    required_skills = models.TextField(help_text="Comma-separated list of required skills")
    
    # Important Dates
    application_deadline = models.DateTimeField()
    drive_date = models.DateField(null=True, blank=True)
    
    # Status
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='DRAFT')
    
    # Metadata
    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        related_name='created_drives'
    )
    created_at = models.DateTimeField(default=timezone.now)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'placement_drives'
        verbose_name = 'Placement Drive'
        verbose_name_plural = 'Placement Drives'
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['status', '-created_at']),
            models.Index(fields=['company', '-created_at']),
        ]
    
    def __str__(self):
        return f"{self.title} - {self.company.company_profile.company_name if hasattr(self.company, 'company_profile') else 'Unknown'}"
    
    @property
    def is_active(self):
        """Check if drive is currently active."""
        return (
            self.status == 'PUBLISHED' and 
            self.application_deadline > timezone.now()
        )
    
    @property
    def applications_count(self):
        """Get total number of applications."""
        return self.applications.count()
