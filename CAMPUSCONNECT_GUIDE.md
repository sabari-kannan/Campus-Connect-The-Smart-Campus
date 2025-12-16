# CampusConnect - User Guide

## Overview
CampusConnect is a comprehensive digital hub for college campuses that bridges the gap between students and administration. It provides a centralized platform for communication, resource sharing, and academic management.

## Getting Started

### For Administrators (First Time Setup)

1. **College Setup**
   - Navigate to the "Setup College" page
   - Enter your college name
   - Provide admin details (name, email, password)
   - Click "Setup College"
   - **Important**: Save the generated college code - students will need this to register

2. **Login**
   - Use your admin email and the password you created during setup
   - You'll be redirected to the admin dashboard

### For Students

1. **Registration**
   - Click "Register as Student" on the login page
   - Enter the college code provided by your administrator
   - Fill in your details (name, email, course, academic year)
   - Click "Register"
   - **Default Password**: `student123` (for demo purposes)

2. **Login**
   - Use your registered email
   - Password: `student123`
   - You'll be redirected to the student dashboard

## Features

### Student Features

#### Dashboard
- View today's class schedule
- See recent announcements
- Quick access to resources and tools
- Track your submissions

#### AI Tools
- **AI Chat Assistant**: Get context-aware responses to your academic questions
- **Code Generator**: Generate code snippets in multiple programming languages with explanations
- **Daily Quiz**: Test your programming knowledge with AI-generated questions

#### Resource Library (Coming Soon)
- Browse course materials by subject and year
- Download past question papers
- View PDFs directly in the browser

#### Timetable (Coming Soon)
- View your weekly class schedule
- See class timings and locations
- Personalized based on your course and year

#### Announcements (Coming Soon)
- View all campus announcements
- See important updates from administration

#### Lab Guidance (Coming Soon)
- Access lab work guidance documents
- Organized by course and lab session

#### My Submissions (Coming Soon)
- Upload assignments and documents
- View submission history
- Track your submitted work

### Admin Features

#### Dashboard
- Overview of campus statistics
- Quick access to management tools
- Monitor student activity

#### Manage Announcements (Coming Soon)
- Create new announcements
- Upload images with announcements
- Edit or delete existing announcements

#### Manage Resources (Coming Soon)
- Upload course materials and past papers
- Categorize by course and academic year
- Manage existing resources

#### Manage Timetable (Coming Soon)
- Edit class schedules for all years
- Update course timings and locations
- Manage multiple courses

#### Manage Courses (Coming Soon)
- Add new courses
- Edit course details
- Remove courses

#### Lab Guidance (Coming Soon)
- Upload lab guidance documents
- Organize by course and session

#### Student Records (Coming Soon)
- View all student submissions
- Filter by academic year
- Download student work

## Technical Details

### Data Storage
- All data is stored in browser localStorage
- Data persists across sessions
- Clear browser data will reset the application

### Authentication
- Simple email/password authentication
- Role-based access (Student/Admin)
- Protected routes for authenticated users

### AI Integration
- Powered by Google's Gemini 2.5 Flash model
- Real-time streaming responses
- Context-aware conversations

## Important Notes

⚠️ **Supabase Unavailable**: This application was designed to use Supabase for backend services, but Supabase is currently unavailable. All functionality has been implemented using browser localStorage as a temporary solution.

### Limitations
- Data is stored locally in the browser
- No real file uploads (files would be base64 encoded)
- No cross-device synchronization
- Data will be lost if browser cache is cleared

### For Production Use
To make this application production-ready:
1. Contact Miaoda official support to enable Supabase
2. Implement proper backend with Supabase
3. Add real file storage using Supabase Storage
4. Implement proper authentication with Supabase Auth
5. Add database tables for all entities
6. Implement real-time updates

## Demo Credentials

### Admin Account
After setting up a college, use:
- Email: The email you provided during setup
- Password: The password you created during setup

### Student Account
After registering as a student:
- Email: Your registered email
- Password: `student123`

## Support

For issues or questions, please contact Miaoda official support regarding Supabase availability.

## Theme Support

The application supports both light and dark themes. Toggle the theme using the sun/moon icon in the header.
