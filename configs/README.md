# Configuration Files

This directory contains configuration files for various components of the TPO Portal system.

## 📁 Directory Structure

### `/nginx`
Nginx web server configuration files for production deployment.

### `/docker`
Docker and Docker Compose configuration files for containerized deployment.

### `/env-templates`
Environment variable templates for different deployment environments.

## 🔐 Security Note

**IMPORTANT**: Never commit actual `.env` files or files containing sensitive credentials to version control. Only commit template files with placeholder values.

## 📋 Configuration Files Overview

### Environment Variables
- `env-templates/.env.backend.template` - Backend environment variables
- `env-templates/.env.frontend.template` - Frontend environment variables
- `env-templates/.env.database.template` - Database configuration

### Web Server
- `nginx/nginx.conf` - Main Nginx configuration
- `nginx/sites-available/tpo-portal` - Site-specific configuration

### Containerization
- `docker/Dockerfile.backend` - Backend Docker image
- `docker/Dockerfile.frontend` - Frontend Docker image
- `docker/docker-compose.yml` - Multi-container orchestration

---

**Last Updated**: February 2026
