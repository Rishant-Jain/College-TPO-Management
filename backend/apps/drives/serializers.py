"""
DRF Serializers for drives app.
"""

from rest_framework import serializers
from .models import PlacementDrive
from apps.accounts.serializers import CompanyProfileSerializer


class PlacementDriveSerializer(serializers.ModelSerializer):
    """Serializer for Placement Drive."""
    
    company_name = serializers.SerializerMethodField()
    is_active = serializers.BooleanField(source='is_active', read_only=True)
    applications_count = serializers.IntegerField(source='applications_count', read_only=True)
    
    class Meta:
        model = PlacementDrive
        fields = [
            'id', 'company', 'company_name', 'title', 'description', 'job_type',
            'ctc_min', 'ctc_max', 'location', 'work_mode', 'eligibility_criteria',
            'required_skills', 'application_deadline', 'drive_date', 'status',
            'is_active', 'applications_count', 'created_by', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_by', 'created_at', 'updated_at']
    
    def get_company_name(self, obj):
        if hasattr(obj.company, 'company_profile'):
            return obj.company.company_profile.company_name
        return obj.company.email


class PlacementDriveDetailSerializer(PlacementDriveSerializer):
    """Detailed serializer for Placement Drive with company details."""
    
    company_details = serializers.SerializerMethodField()
    
    class Meta(PlacementDriveSerializer.Meta):
        fields = PlacementDriveSerializer.Meta.fields + ['company_details']
    
    def get_company_details(self, obj):
        if hasattr(obj.company, 'company_profile'):
            return CompanyProfileSerializer(obj.company.company_profile).data
        return None
