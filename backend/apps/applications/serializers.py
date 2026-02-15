"""
DRF Serializers for applications app.
"""

from rest_framework import serializers
from .models import Application
from apps.accounts.serializers import StudentProfileSerializer
from apps.drives.serializers import PlacementDriveSerializer


class ApplicationSerializer(serializers.ModelSerializer):
    """Serializer for Application."""
    
    student_name = serializers.SerializerMethodField()
    drive_title = serializers.CharField(source='drive.title', read_only=True)
    
    class Meta:
        model = Application
        fields = [
            'id', 'student', 'student_name', 'drive', 'drive_title',
            'applied_at', 'status', 'is_eligible', 'cover_letter', 'updated_at'
        ]
        read_only_fields = ['id', 'applied_at', 'is_eligible', 'updated_at']
    
    def get_student_name(self, obj):
        if hasattr(obj.student, 'student_profile'):
            return obj.student.student_profile.full_name
        return obj.student.email


class ApplicationDetailSerializer(ApplicationSerializer):
    """Detailed serializer for Application with full student and drive details."""
    
    student_details = serializers.SerializerMethodField()
    drive_details = PlacementDriveSerializer(source='drive', read_only=True)
    
    class Meta(ApplicationSerializer.Meta):
        fields = ApplicationSerializer.Meta.fields + ['student_details', 'drive_details']
    
    def get_student_details(self, obj):
        if hasattr(obj.student, 'student_profile'):
            return StudentProfileSerializer(obj.student.student_profile).data
        return None
