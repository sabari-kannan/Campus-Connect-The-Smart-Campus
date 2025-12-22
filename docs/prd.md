# CampusConnect Web Application Requirements Document

## 1. Application Overview

### 1.1 Application Name
CampusConnect

### 1.2 Application Description
CampusConnect is a comprehensive digital hub for college campuses that bridges the gap between students and administration. It provides a centralized platform for communication, resource sharing, and academic management, serving as a one-stop solution for campus life.

### 1.3 Technology Stack
- Frontend Framework: Next.js\n- Backend & Database: Firebase with Real-Time Database
- AI Integration: Google Genkit
- Video Integration: YouTube embedded player\n- Responsive Design: Fully mobile and desktop compatible

## 2. Core Features
\n### 2.1 Role-Based Access Control
- Dual-role system with distinct permissions and separate login portals
- Student Role: Access to personal dashboard, resources, submissions, and AI tools via OSS Google login
- Administrator Role: Independent login with dedicated password; full management capabilities including announcements, timetable editing, resource uploads, lab guide uploads, and student record viewing/editing

### 2.2 Registration and Authentication System
\n#### 2.2.1 College Registration
- One-time setup for administrators
- College code: BRU06
- Create master admin password for administrator login
- Admin login uses separate password authentication (not Google login)
\n#### 2.2.2 Administrator Login
- Dedicated admin login portal
- Authentication via admin password (created during college registration)\n- Access to all administrative functions:\n  - Upload resources and announcements
  - Upload lab guidance documents with YouTube video links
  - View and download student submissions
  - Manage timetables and courses
  - Add and manage course catalog
\n#### 2.2.3 Student Registration
- Account creation using college-specific code
- Required fields: name, email, academic year
- Course selection: Students select their enrolled course from available courses added by admin
- Secure authentication via OSS Google login
\n### 2.3 Student Dashboard
- Personalized interface displaying:
  - Daily class timetable with real-time updates\n  - Recent campus announcements with instant notifications
  - Resource availability statistics
  - Quick access to key features
- Live data synchronization for immediate content updates
\n### 2.4 Dynamic Resource Library
- Admin capabilities:\n  - Upload course materials and past question papers
  - Categorize resources by course (all bachelor degree programs) and academic year
- Student capabilities:
  - Browse and download all resources uploaded by admin
  - Built-in PDF viewer for convenient document preview
  - Search and filter by category
  - Download files directly to local device
- Real-time updates when new resources are added

### 2.5 Real-Time Announcements System
- Admin capabilities:
  - Create and publish announcements with text content
  - Create and publish announcements with image attachments
  - Announcement components: title, content body, optional image
  - Instant delivery to all students
- Student capabilities:\n  - View all announcements posted by admin
  - Download image attachments from announcements
  - Cannot create, edit, or delete announcements
- Instant visibility for all users without page refresh
- Campus-wide distribution with real-time synchronization
- Live notification badges for new announcements
\n### 2.6 Interactive Timetable Management
- Timetable structure:
  - 5-day weekly schedule (Monday to Friday)
  - 5 periods per day
- Admin features:
  - Full edit and modify permissions for all class schedules
  - Update course timings and locations with instant propagation
  - Manage timetables for all academic years
- Student features:
  - View all timetables created by admin
  - Cannot edit or modify timetable\n  - Personalized timetable based on year and course
  - Real-time updates when admin makes changes

### 2.7 AI-Powered Academic Tools (Genkit Integration)\n
#### 2.7.1 AI Chat Assistant
- General-purpose conversational support\n- Context-aware responses incorporating registered user information
- Academic guidance and query resolution

#### 2.7.2 Code Snippet Generator
- Multi-language code generation
- Detailed explanations for generated code
- Support for various programming languages

#### 2.7.3 Daily Quiz
- New multiple-choice programming question each day
- Automated question rotation
- Instant feedback on answers

#### 2.7.4 Lab Guidance Portal
- Admin capabilities:
  - Upload lab work guidance documents
  - Add YouTube video links for each lab guidance
  - Categorize by academic year
  - Categorize by programming language (multiple language options available)\n- Student capabilities:
  - Browse and download lab guidance materials uploaded by admin
  - Filter by year selection
  - Filter by programming language selection
  - Watch embedded YouTube videos for selected programs
  - Execute and practice programming concepts demonstrated in videos
  - Built-in document viewer
- Real-time updates when new lab guides are uploaded\n- YouTube video integration:
  - Embedded video player within the platform
  - Students can select specific programming topics to view corresponding videos
  - Video playback controls and quality settings
  - Seamless integration with lab guidance documents
\n### 2.8 Secure Document Management

#### 2.8.1 Student Submissions Portal
- Student capabilities:
  - Upload assignments, projects, and other teacher-requested files\n  - Organize submissions by course and assignment type
  - Track submission history and status
  - View feedback from administrators
- Secure file storage with real-time upload status
- Support for multiple file formats
- Submission timestamp tracking

#### 2.8.2 Admin Submissions Management
- Password-protected access via admin login
- View all student submissions organized by:
  - Academic year
  - Course
  - Student name
  - Submission date
- Download submitted files for review
- Filter and search capabilities for efficient management
- Real-time updates when new submissions are uploaded

### 2.9 Course Management
- Admin capabilities:
  - Add new courses to the system
  - Edit existing course information
  - Remove courses when no longer offered
  - Manage course metadata (course code, name, description)
- Student capabilities:
  - Select enrolled course during registration from available courses
  - View course information
- Dynamic course integration:
  - Automatically appears in student registration form
  - Updates resource categorization options\n  - Reflects in timetable management
  - Integrates with all relevant dropdowns and filters
- Real-time updates across all system components when courses are modified\n
### 2.10 Real-Time Data Synchronization
- Firebase Real-Time Database integration for instant updates
- Automatic data synchronization across all connected devices
- Live updates for:
  - New announcements
  - Timetable changes
  - Resource additions
  - Submission status updates
  - Course modifications
- No page refresh required for content updates
- Optimized data listeners for efficient bandwidth usage
- Offline support with automatic sync when connection restored

### 2.11 User Profile & Settings

#### 2.11.1 Common Settings (Both Student and Admin)
- Profile Management:
  - View and edit personal information (name, email)
  - Update profile picture
  - Change password or authentication settings
- Display Preferences:
  - Theme switcher (light mode / dark mode)
  - Language selection
  - Font size adjustment
- Notification Settings:
  - Enable/disable email notifications
  - Enable/disable push notifications
  - Configure notification frequency
  - Select notification categories (announcements, timetable updates, submissions)
- Privacy Settings:
  - Control profile visibility
  - Manage data sharing preferences
- Account Security:\n  - Two-factor authentication toggle
  - Active sessions management\n  - Login history view

#### 2.11.2 Additional Admin Settings
- System Configuration:
  - Manage college information and branding
  - Configure academic year settings
  - Set default permissions for new users\n- User Management:
  - View all registered students and administrators
  - Activate or deactivate user accounts
  - Reset user passwords
  - Assign or modify user roles
- Content Moderation:
  - Set approval workflows for student submissions
  - Configure automatic content filtering rules
- Backup & Maintenance:
  - Schedule automatic database backups
  - Export system logs
  - View system health and performance metrics\n- Integration Settings:
  - Manage API keys for external services\n  - Configure YouTube video embedding preferences
  - Adjust AI tool parameters

## 3. Design Style

### 3.1 Visual Design\n- Color Scheme: Professional academic palette with primary blue (#2563EB) for trust and reliability, complemented by neutral grays and white backgrounds for clarity
- Layout: Card-based dashboard design with clear visual hierarchy and organized content sections
- Typography: Clean sans-serif fonts with distinct heading sizes for easy content scanning
- Interactive Elements: Rounded corners (8px radius) with subtle hover effects and smooth transitions for enhanced user experience\n- Real-time Indicators: Subtle pulse animations and notification badges to highlight live updates
- Video Player: Embedded YouTube player with responsive sizing and standard playback controls
\n### 3.2 User Interface Characteristics
- Clean and intuitive navigation structure
- Fully responsive across all device sizes
- Consistent component styling throughout the application
- Accessible design following WCAG guidelines
- Modern, professional aesthetic suitable for academic environment
- Separate login interfaces for students (Google login) and administrators (password login)
- Live update indicators for real-time content changes
- Seamless video integration within lab guidance interface