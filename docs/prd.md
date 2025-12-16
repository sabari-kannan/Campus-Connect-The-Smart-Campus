# CampusConnect Web Application Requirements Document

## 1. Application Overview

### 1.1 Application Name
CampusConnect

### 1.2 Application Description
CampusConnect is a comprehensive digital hub for college campuses that bridges the gap between students and administration. It provides a centralized platform for communication, resource sharing, and academic management, serving as a one-stop solution for campus life.

### 1.3 Technology Stack
- Frontend Framework: Next.js\n- Backend & Database: Firebase\n- AI Integration: Google Genkit
- Responsive Design: Fully mobile and desktop compatible

### 1.4 Database Architecture
- Separate database instances for different data domains:\n  - User Authentication Database: Stores student and administrator credentials
  - Academic Resources Database: Manages course materials, past papers, and lab guidance documents
  - Announcements Database: Handles campus-wide announcements and notifications
  - Timetable Database: Stores class schedules and course information
  - Submissions Database: Manages student assignments and personal documents
  - Course Management Database: Maintains course catalog and related metadata
- Each database can be independently accessed and managed through the admin interface
- Clear data separation ensures better security, scalability, and maintenance

## 2. Core Features
\n### 2.1 Role-Based Access Control
- Dual-role system with distinct permissions and separate login portals
- Student Role: Access to personal dashboard, resources, submissions, and AI tools via OSS Google login
- Administrator Role: Independent login with dedicated password; full management capabilities including announcements, timetable editing, resource uploads, lab guide uploads, and student record viewing/editing

### 2.2 Registration and Authentication System

#### 2.2.1 College Registration
- One-time setup for administrators
- College code: BRU06\n- Create master admin password for administrator login
- Admin login uses separate password authentication (not Google login)

#### 2.2.2 Administrator Login
- Dedicated admin login portal
- Authentication via admin password (created during college registration)
- Access to all administrative functions:
  - Upload resources and announcements
  - Upload lab guidance documents
  - View and edit student submissions
  - Manage timetables and courses
  - View separate database structures and contents

#### 2.2.3 Student Registration
- Account creation using college-specific code
- Required fields: name, email, academic year, course
- Secure authentication via OSS Google login

### 2.3 Student Dashboard
- Personalized interface displaying:
  - Daily class timetable
  - Recent campus announcements
  - Resource availability statistics
  - Quick access to key features

### 2.4 Dynamic Resource Library
- Admin capabilities:
  - Upload course materials and past question papers
  - Categorize resources by course and academic year
- Student capabilities:
  - Browse and download resources
  - Built-in PDF viewer for convenient document preview
  - Search and filter by category

### 2.5 Real-Time Announcements System
- Admin broadcast functionality
- Announcement components:
  - Title
  - Content body
  - Optional image attachments
- Instant visibility for all users
- Campus-wide distribution

### 2.6 Interactive Timetable Management
- Admin features:
  - Edit and modify class schedules for all academic years
  - Update course timings and locations
- Student features:
  - Read-only view of weekly schedule
  - Personalized timetable based on year and course\n
### 2.7 AI-Powered Academic Tools (Genkit Integration)

#### 2.7.1 AI Chat Assistant
- General-purpose conversational support
- Context-aware responses incorporating registered user information\n- Academic guidance and query resolution\n
#### 2.7.2 Code Snippet Generator\n- Multi-language code generation\n- Detailed explanations for generated code
- Support for various programming languages

#### 2.7.3 Daily Quiz\n- New multiple-choice programming question each day
- Automated question rotation
- Instant feedback on answers

#### 2.7.4 Lab Guidance Portal
- Admin upload area for lab work guidance documents
- Organized by course and lab session
- Student access to relevant lab materials\n
### 2.8 Secure Document Management
\n#### 2.8.1 Student Submissions Portal
- Private upload area for assignments and personal documents
- Secure file storage\n- Submission history tracking

#### 2.8.2 Admin Records Management
- Password-protected access via admin login\n- View and edit all student submissions
- Filter submissions by academic year
- Download and review capabilities\n- Edit submission details and status\n
### 2.9 Course Management
- Admin-only feature
- Dynamic course addition
- Automatic integration into:\n  - Registration forms
  - Resource categorization
  - Timetable options
  - All relevant dropdowns and filters\n
### 2.10 Database Visualization Dashboard
- Admin-only feature
- Visual representation of separate database structures
- Display database contents in organized tables
- Filter and search capabilities for each database
- Export database data for backup or analysis
- Real-time database statistics and usage metrics

### 2.11 User Profile & Settings
- Profile information management\n- Update personal details
- Notification preferences configuration
- Theme switcher (light/dark mode)\n- Account security settings
\n## 3. Design Style\n
### 3.1 Visual Design
- Color Scheme: Professional academic palette with primary blue (#2563EB) for trust and reliability, complemented by neutral grays and white backgrounds for clarity
- Layout: Card-based dashboard design with clear visual hierarchy and organized content sections
- Typography: Clean sans-serif fonts with distinct heading sizes for easy content scanning
- Interactive Elements: Rounded corners (8px radius) with subtle hover effects and smooth transitions for enhanced user experience

### 3.2 User Interface Characteristics
- Clean and intuitive navigation structure
- Fully responsive across all device sizes
- Consistent component styling throughout the application
- Accessible design following WCAG guidelines
- Modern, professional aesthetic suitable for academic environment
- Separate login interfaces for students (Google login) and administrators (password login)
- Clear visual separation of database sections in admin dashboard