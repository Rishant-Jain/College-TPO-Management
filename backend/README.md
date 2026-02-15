# Backend - Django Application

This directory contains the Django backend application for the TPO Portal.

## 🚀 Quick Start

### Prerequisites
- Python 3.10 or higher
- PostgreSQL 14 or higher
- pip (Python package manager)

### Installation

1. **Create a virtual environment** (recommended):
```bash
python -m venv venv
```

2. **Activate the virtual environment**:
```bash
# Windows
venv\Scripts\activate

# Linux/Mac
source venv/bin/activate
```

3. **Install dependencies**:
```bash
pip install -r requirements.txt
```

### Configuration

Environment variables and database configuration will be set up in subsequent phases.

## 📦 Dependencies

The `requirements.txt` includes:
- **Django 4.2.9**: Core web framework
- **Django REST Framework 3.14.0**: API development
- **psycopg2-binary 2.9.9**: PostgreSQL database adapter
- **python-decouple**: Environment variable management
- **django-cors-headers**: CORS handling for frontend integration
- **djangorestframework-simplejwt**: JWT authentication
- **Pillow**: Image processing for profile pictures and documents

## 🏗️ Project Structure (Coming Soon)

```
backend/
├── apps/                    # Django applications
│   ├── students/           # Student management
│   ├── companies/          # Company management
│   ├── drives/             # Placement drive management
│   ├── applications/       # Application tracking
│   └── notifications/      # Notification system
├── core/                   # Core settings and configurations
│   ├── settings/           # Environment-specific settings
│   ├── urls.py            # URL routing
│   └── wsgi.py            # WSGI configuration
├── api/                    # API layer
│   ├── serializers/       # DRF serializers
│   ├── views/             # API views
│   └── permissions/       # Custom permissions
├── manage.py              # Django management script
└── requirements.txt       # Python dependencies
```

## 🔄 Next Steps

1. Initialize Django project
2. Create core Django apps
3. Design and implement database models
4. Set up authentication system
5. Develop RESTful API endpoints

---

**Status**: Initial setup complete  
**Last Updated**: February 2026
