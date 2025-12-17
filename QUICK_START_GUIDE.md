# 🚀 CampusConnect - Quick Start Guide

## Welcome to CampusConnect!

CampusConnect is your comprehensive digital hub for college campus management, featuring 20 science degree programs with BCA (Bachelor of Computer Applications) as the flagship course.

## 📋 Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- JavaScript enabled
- localStorage enabled

## 🎯 Getting Started in 3 Steps

### Step 1: Initialize Demo Data (First Time Only)

1. Open CampusConnect in your browser
2. Navigate to `/demo-setup`
3. Click the **"Initialize Demo Data"** button
4. Wait for the success message: ✅ "Demo data initialized successfully!"

**What gets created:**
- 1 Demo College (Brunel University - Code: BRU06)
- 1 Admin Account
- 20 Science Degree Courses (including BCA)
- Sample announcements and data

### Step 2: Login as Administrator

1. Navigate to `/admin/login`
2. Enter credentials:
   ```
   College Code: BRU06
   Admin Password: admin123
   ```
3. Click **"Login"**
4. You'll be redirected to the Admin Dashboard

### Step 3: Explore Features

Now you can access all admin features:
- 📢 Announcements
- 📅 Timetable Management
- 📚 Resources Library
- 🔬 Lab Guidance
- 🎓 Course Management
- 👥 Student Records

## 🎓 Available Courses (20 Science Degrees)

### 💻 Computer Science & Technology (6 courses)
- **Bachelor of Computer Applications (BCA)** ⭐ Featured
- B.Sc. Computer Science
- B.Sc. Information Technology
- B.Sc. Data Science
- B.Sc. Artificial Intelligence
- B.Sc. Cyber Security

### 🔬 Physical Sciences (3 courses)
- B.Sc. Physics
- B.Sc. Chemistry
- B.Sc. Geology

### 📊 Mathematical Sciences (2 courses)
- B.Sc. Mathematics
- B.Sc. Statistics

### 🧬 Life Sciences (5 courses)
- B.Sc. Biotechnology
- B.Sc. Microbiology
- B.Sc. Biochemistry
- B.Sc. Zoology
- B.Sc. Botany

### 🌍 Interdisciplinary Sciences (4 courses)
- B.Sc. Environmental Science
- B.Sc. Electronics
- B.Sc. Astronomy
- B.Sc. Forensic Science

## 🎛️ Admin Features Overview

### 📢 Announcements
**Purpose:** Broadcast important messages to all students

**How to use:**
1. Go to `/admin/announcements`
2. Click "Create Announcement"
3. Fill in:
   - Title (e.g., "Holiday Notice")
   - Content (your message)
   - Image (optional)
4. Click "Post Announcement"

**Features:**
- Text and image support
- Instant visibility to all users
- Edit and delete capabilities

### 📅 Timetable Management
**Purpose:** Create and manage class schedules

**How to use:**
1. Go to `/admin/timetable`
2. Select Course (e.g., BCA)
3. Select Year (1-4)
4. Click any cell in the 5×5 grid
5. Enter:
   - Subject name
   - Location/Room
6. Click "Save"

**Grid Layout:**
- **Rows:** Monday to Friday (5 days)
- **Columns:** Period 1 to 5 (5 periods)
- **Total:** 25 time slots per course per year

### 📚 Resources Library
**Purpose:** Upload and share course materials

**How to use:**
1. Go to `/admin/resources`
2. Click "Upload Resource"
3. Fill in:
   - Title (e.g., "Chapter 1 Notes")
   - Description
   - Course (select from 20 courses)
   - Year (1-4)
   - Category (Notes/Past Papers)
   - File (PDF, DOC, etc.)
4. Click "Upload"

**Features:**
- File upload with preview
- Filter by course and year
- Download and delete options
- Built-in PDF viewer

### 🔬 Lab Guidance
**Purpose:** Provide lab materials and programming guides

**How to use:**
1. Go to `/admin/lab-guidance`
2. Click "Upload Lab Material"
3. Fill in:
   - Title (e.g., "Java Lab 1")
   - Description
   - Course (e.g., BCA)
   - Year (1-4)
   - Programming Language (18 options)
   - File
4. Click "Upload"

**Supported Languages:**
- Java, Python, C, C++, JavaScript
- PHP, Ruby, Go, Rust, Swift
- Kotlin, TypeScript, R, MATLAB
- Scala, Perl, Shell, SQL, Assembly

### 🎓 Course Management
**Purpose:** Add and manage degree programs

**How to use:**
1. Go to `/admin/courses`
2. Click "Add Course"
3. Fill in:
   - Course Name (e.g., "B.Sc. Robotics")
   - Course Code (e.g., "BSC-ROB")
4. Click "Add Course"

**Note:** 20 science courses are pre-loaded

### 👥 Student Records
**Purpose:** View student submissions and documents

**How to use:**
1. Go to `/admin/records`
2. Enter admin password: `admin123`
3. Filter by year if needed
4. View and download student submissions

## 👨‍🎓 Student Features

### Registration
1. Go to `/student/register`
2. Enter college code: `BRU06`
3. Fill in:
   - Name
   - Email
   - Course (select from 20 courses)
   - Year (1-4)
4. Click "Register"

### Login
1. Go to `/student/login`
2. Enter your email
3. Access your dashboard

### Dashboard
View personalized content:
- Today's timetable
- Recent announcements
- Available resources
- Quick access to features

### Resources
- Browse course materials
- Filter by category
- Download files
- Preview PDFs

### Lab Guidance
- Access lab materials
- Filter by programming language
- Download guides

### Submissions
- Upload assignments
- View submission history
- Private document storage

## 🔧 Troubleshooting

### Issue: Courses not showing in dropdown

**Solution:**
```javascript
// Open browser console (F12)
localStorage.clear();
// Then refresh and go to /demo-setup
// Click "Initialize Demo Data"
```

### Issue: Login not working

**Check:**
- College Code: `BRU06` (case-sensitive)
- Admin Password: `admin123`
- Demo data initialized

### Issue: Data not persisting

**Check:**
- Browser localStorage enabled
- Not in incognito/private mode
- Sufficient storage space

### Issue: Page not loading

**Try:**
1. Hard refresh: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
2. Clear browser cache
3. Try different browser

## 📊 System Status Check

### Verify Installation

Open browser console (F12) and run:

```javascript
// Check if demo data exists
const colleges = JSON.parse(localStorage.getItem('colleges') || '[]');
const courses = JSON.parse(localStorage.getItem('courses') || '[]');
const users = JSON.parse(localStorage.getItem('users') || '[]');

console.log('Colleges:', colleges.length); // Should be 1
console.log('Courses:', courses.length);   // Should be 20
console.log('Users:', users.length);       // Should be at least 1

// View course names
courses.forEach(c => console.log(c.name));
```

**Expected Output:**
```
Colleges: 1
Courses: 20
Users: 1
Bachelor of Computer Applications (BCA)
B.Sc. Computer Science
B.Sc. Information Technology
... (17 more)
```

## 🎨 UI Features

### Dark Mode
- Toggle in user profile settings
- Automatic theme persistence
- Smooth transitions

### Responsive Design
- Desktop optimized
- Mobile friendly
- Tablet compatible

### Navigation
- Clear menu structure
- Breadcrumb navigation
- Quick access buttons

## 📱 Browser Compatibility

### Fully Supported
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

### Partially Supported
- ⚠️ Chrome 80-89
- ⚠️ Firefox 78-87
- ⚠️ Safari 13

### Not Supported
- ❌ Internet Explorer
- ❌ Chrome < 80
- ❌ Firefox < 78

## 🔐 Security Notes

### Admin Access
- Admin password required for sensitive operations
- Password: `admin123` (demo only - change in production)
- Secure session management

### Student Privacy
- Student submissions are private
- Only admins can view all submissions
- Secure authentication

### Data Storage
- All data stored in browser localStorage
- No external server required
- Data persists across sessions

## 📚 Additional Resources

### Documentation
- `SCIENCE_COURSES_UPDATE.md` - Course list details
- `COURSE_DROPDOWN_COMPLETE_FIX.md` - Technical details
- `TROUBLESHOOTING.md` - Common issues
- `FEATURES_IMPLEMENTED.md` - Complete feature list

### Support
- Check browser console for errors
- Review documentation files
- Verify demo data initialization

## 🎯 Quick Tips

### For Administrators
1. **Initialize demo data first** before any other action
2. **Use consistent naming** for courses and resources
3. **Organize resources** by year and category
4. **Update timetables** at the start of each semester
5. **Post announcements** regularly to keep students informed

### For Students
1. **Register with correct course** to see relevant content
2. **Check dashboard daily** for announcements
3. **Download resources** before exams
4. **Submit assignments** on time
5. **Keep track** of your submissions

## 🚀 Next Steps

After completing the quick start:

1. **Customize Courses** - Add your institution's specific courses
2. **Upload Resources** - Add course materials and past papers
3. **Create Timetables** - Set up schedules for all courses
4. **Post Announcements** - Welcome students and share important info
5. **Add Lab Materials** - Upload programming guides and lab manuals

## 📞 Need Help?

### Debug Mode
Enable debug logging by opening browser console (F12)
- Resources page shows: `📚 Loaded courses: 20 [...]`
- Timetable page shows: `📚 Loaded courses for timetable: 20 [...]`

### Common Commands
```javascript
// View all localStorage keys
Object.keys(localStorage);

// View current user
JSON.parse(localStorage.getItem('currentUser') || '{}');

// View all courses
JSON.parse(localStorage.getItem('courses') || '[]');

// Clear all data (use with caution!)
localStorage.clear();
```

---

**Version:** 2.0.0
**Last Updated:** 2025-12-16
**Status:** ✅ Ready for Use
**Featured Course:** Bachelor of Computer Applications (BCA)
**Total Courses:** 20 Science Degree Programs

**Happy Learning! 🎓**
