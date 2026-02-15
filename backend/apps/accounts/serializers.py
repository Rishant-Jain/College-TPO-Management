"""
DRF Serializers for accounts app.
"""

from rest_framework import serializers
from django.contrib.auth.password_validation import validate_password
from .models import User, StudentProfile, CompanyProfile, CoordinatorProfile


class UserSerializer(serializers.ModelSerializer):
    """Serializer for User model."""
    
    class Meta:
        model = User
        fields = ['id', 'email', 'role', 'is_active', 'created_at']
        read_only_fields = ['id', 'created_at']


class StudentProfileSerializer(serializers.ModelSerializer):
    """Serializer for Student Profile."""
    
    user = UserSerializer(read_only=True)
    full_name = serializers.CharField(source='full_name', read_only=True)
    
    class Meta:
        model = StudentProfile
        fields = [
            'id', 'user', 'enrollment_number', 'first_name', 'last_name', 'full_name',
            'phone', 'alternate_email', 'department', 'program', 'batch', 'cgpa',
            'current_semester', 'date_of_birth', 'gender', 'profile_picture', 'resume',
            'verification_status', 'verified_by', 'verified_at', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'user', 'verification_status', 'verified_by', 'verified_at', 'created_at', 'updated_at']


class CompanyProfileSerializer(serializers.ModelSerializer):
    """Serializer for Company Profile."""
    
    user = UserSerializer(read_only=True)
    
    class Meta:
        model = CompanyProfile
        fields = [
            'id', 'user', 'company_name', 'industry', 'company_size', 'website',
            'description', 'contact_person_name', 'contact_phone', 'logo',
            'verification_status', 'verified_by', 'verified_at', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'user', 'verification_status', 'verified_by', 'verified_at', 'created_at', 'updated_at']


class CoordinatorProfileSerializer(serializers.ModelSerializer):
    """Serializer for Coordinator Profile."""
    
    user = UserSerializer(read_only=True)
    full_name = serializers.CharField(source='full_name', read_only=True)
    
    class Meta:
        model = CoordinatorProfile
        fields = [
            'id', 'user', 'first_name', 'last_name', 'full_name', 'phone',
            'employee_id', 'department', 'designation', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'user', 'created_at', 'updated_at']


class RegisterSerializer(serializers.ModelSerializer):
    """Serializer for user registration."""
    
    password = serializers.CharField(write_only=True, required=True, validators=[validate_password])
    password2 = serializers.CharField(write_only=True, required=True)
    
    class Meta:
        model = User
        fields = ['email', 'password', 'password2', 'role']
    
    def validate(self, attrs):
        if attrs['password'] != attrs['password2']:
            raise serializers.ValidationError({"password": "Password fields didn't match."})
        return attrs
    
    def create(self, validated_data):
        validated_data.pop('password2')
        user = User.objects.create_user(**validated_data)
        return user
