# CampusConnect - Demo Guide

## Quick Demo Setup with College Code BRU06

### Option 1: Automatic Demo Data Initialization (Recommended)

1. **Access Demo Setup Page**
   - Navigate to `/demo-setup` or click "Initialize Demo Data" link on the login page

2. **Initialize Demo Data**
   - Click the "Initialize Demo Data" button
   - This will create:
     - College: Brunel University (Code: **BRU06**)
     - Admin account
     - 4 sample courses (Computer Science, Software Engineering, IT, Data Science)
     - 3 student accounts
     - 3 announcements
     - 6 timetable entries for Computer Science Year 2

3. **Copy Credentials**
   - Use the copy buttons to easily copy login credentials
   - All credentials are displayed on the demo setup page

### Demo Credentials

#### College Information
- **College Name**: Brunel University
- **College Code**: `BRU06`

#### Admin Account
- **Email**: `admin@brunel.edu`
- **Password**: `admin123`

#### Student Accounts

**Student 1 - John Doe**
- **Email**: `john.doe@student.brunel.edu`
- **Password**: `student123`
- **Course**: Computer Science
- **Year**: 2

**Student 2 - Jane Smith**
- **Email**: `jane.smith@student.brunel.edu`
- **Password**: `student123`
- **Course**: Software Engineering
- **Year**: 3

**Student 3 - Mike Johnson**
- **Email**: `mike.johnson@student.brunel.edu`
- **Password**: `student123`
- **Course**: Data Science
- **Year**: 1

### Option 2: Manual Setup

If you prefer to set up manually:

1. **Setup College**
   - Go to `/college-setup`
   - Enter college details
   - Note down the generated college code

2. **Register Students**
   - Go to `/register`
   - Use the college code to register students

3. **Login**
   - Use the credentials you created

## What's Included in Demo Data

### Courses
- Computer Science (CS)
- Software Engineering (SE)
- Information Technology (IT)
- Data Science (DS)

### Announcements
1. **Welcome to CampusConnect!** - Introduction to the platform
2. **Mid-Term Examinations Schedule** - Exam information
3. **New AI Tools Available** - Feature announcement

### Timetable (Computer Science Year 2)
- **Monday**: Data Structures (9:00-11:00), Database Systems (14:00-16:00)
- **Tuesday**: Web Development (10:00-12:00)
- **Wednesday**: Algorithms (9:00-11:00)
- **Thursday**: Software Engineering (13:00-15:00)
- **Friday**: Computer Networks (11:00-13:00)

## Testing the Application

### As Admin
1. Login with admin credentials
2. View admin dashboard with statistics
3. Access AI Tools (Chat, Code Generator, Quiz)
4. Navigate to management pages (currently placeholders)

### As Student
1. Login with any student credentials
2. View personalized dashboard
3. See today's classes (if you're Year 2 Computer Science)
4. Check announcements
5. Use AI Tools:
   - Chat with AI assistant
   - Generate code snippets
   - Take daily programming quiz

## Features to Test

### ✅ Fully Functional
- Authentication (Login/Logout)
- Role-based access control
- Dashboard (Student & Admin)
- AI Chat Assistant
- Code Generator
- Daily Quiz
- Theme Switcher (Light/Dark)
- Responsive Design

### 📝 Placeholder Pages
- Resource Library
- Timetable Management
- Announcements Management
- Lab Guidance
- Student Submissions
- Profile & Settings
- All Admin Management Pages

## Clearing Demo Data

If you want to start fresh:

1. Go to `/demo-setup`
2. Click "Clear All Data" button
3. Confirm the action
4. Re-initialize demo data or set up manually

**Warning**: This will delete all data from localStorage!

## Tips for Demo

1. **Try Both Roles**: Login as both admin and student to see different views
2. **Test AI Tools**: The AI features are fully functional and use Google's Gemini 2.5 Flash
3. **Check Responsiveness**: Try the application on different screen sizes
4. **Toggle Theme**: Use the sun/moon icon to switch between light and dark modes
5. **Explore Navigation**: Check the header menu for all available features

## Known Limitations

- Data is stored in browser localStorage (not persistent across devices)
- File uploads are not implemented (would use base64 encoding)
- Some features show placeholder pages
- No real-time synchronization
- Supabase backend is unavailable (using localStorage as workaround)

## Next Steps for Production

To make this production-ready:
1. Enable Supabase backend
2. Implement real authentication with Google SSO
3. Add file storage for uploads
4. Implement all placeholder features
5. Add real-time updates
6. Deploy to production environment

## Support

For questions or issues:
- Check `QUICK_START.md` for basic usage
- See `CAMPUSCONNECT_GUIDE.md` for detailed features
- Review `IMPLEMENTATION_SUMMARY.md` for technical details

---

**Enjoy exploring CampusConnect with college code BRU06!** 🎓
