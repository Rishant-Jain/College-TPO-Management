"""
API views for accounts app.
"""

from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.views import APIView
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import authenticate
from .models import User, StudentProfile, CompanyProfile, CoordinatorProfile
from .serializers import (
    RegisterSerializer, UserSerializer, StudentProfileSerializer,
    CompanyProfileSerializer, CoordinatorProfileSerializer
)


class RegisterView(generics.CreateAPIView):
    """User registration endpoint."""
    
    queryset = User.objects.all()
    permission_classes = [AllowAny]
    serializer_class = RegisterSerializer
    
    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        
        # Generate JWT tokens
        refresh = RefreshToken.for_user(user)
        
        return Response({
            'success': True,
            'data': {
                'user': UserSerializer(user).data,
                'tokens': {
                    'refresh': str(refresh),
                    'access': str(refresh.access_token),
                }
            },
            'message': 'User registered successfully'
        }, status=status.HTTP_201_CREATED)


class LoginView(APIView):
    """User login endpoint."""
    
    permission_classes = [AllowAny]
    
    def post(self, request):
        email = request.data.get('email')
        password = request.data.get('password')
        
        if not email or not password:
            return Response({
                'success': False,
                'message': 'Email and password are required',
                'errors': {'detail': 'Missing credentials'}
            }, status=status.HTTP_400_BAD_REQUEST)
        
        user = authenticate(email=email, password=password)
        
        if user is None:
            return Response({
                'success': False,
                'message': 'Invalid credentials',
                'errors': {'detail': 'Email or password is incorrect'}
            }, status=status.HTTP_401_UNAUTHORIZED)
        
        if not user.is_active:
            return Response({
                'success': False,
                'message': 'Account is inactive',
                'errors': {'detail': 'This account has been deactivated'}
            }, status=status.HTTP_403_FORBIDDEN)
        
        # Generate JWT tokens
        refresh = RefreshToken.for_user(user)
        
        return Response({
            'success': True,
            'data': {
                'user': UserSerializer(user).data,
                'tokens': {
                    'refresh': str(refresh),
                    'access': str(refresh.access_token),
                }
            },
            'message': 'Login successful'
        })


class ProfileView(APIView):
    """Get current user profile based on role."""
    
    permission_classes = [IsAuthenticated]
    
    def get(self, request):
        user = request.user
        
        profile_data = None
        if user.role == 'STUDENT' and hasattr(user, 'student_profile'):
            profile_data = StudentProfileSerializer(user.student_profile).data
        elif user.role == 'COMPANY' and hasattr(user, 'company_profile'):
            profile_data = CompanyProfileSerializer(user.company_profile).data
        elif user.role == 'COORDINATOR' and hasattr(user, 'coordinator_profile'):
            profile_data = CoordinatorProfileSerializer(user.coordinator_profile).data
        
        return Response({
            'success': True,
            'data': {
                'user': UserSerializer(user).data,
                'profile': profile_data
            },
            'message': 'Profile retrieved successfully'
        })
