# 🔐 Admin Login Guide for CampusConnect

## How to Login as Administrator

### Step 1: Navigate to Admin Login
1. Open the CampusConnect application
2. Go to the login page
3. Click on **"Admin Login"** link (displayed in red text at the bottom)

### Step 2: Enter Admin Credentials
You need two pieces of information:
- **College Code**: The unique code for your college
- **Admin Password**: The password set during college setup

### Step 3: Access Admin Dashboard
After successful login, you'll be redirected to the Admin Dashboard with full management capabilities.

---

## 🎯 Demo Credentials (For Testing)

If you've initialized the demo data using the Demo Setup page, use these credentials:

```
College Code: BRU06
Admin Password: admin123
```

---

## 🚀 Admin Features Available

Once logged in as admin, you can:

### 1. **Manage Resources** (`/admin/resources`)
- Upload course materials (PDF, DOC, DOCX, PPT, PPTX)
- Upload past question papers
- Organize by course and year
- Delete existing resources
- Download resources

### 2. **Create Announcements** (`/admin/announcements`)
- Post campus-wide announcements
- Add images to announcements
- Manage existing announcements

### 3. **Manage Timetable** (`/admin/timetable`)
- Edit class schedules
- Update course timings
- Modify locations
- Organize by year and course

### 4. **Lab Guidance** (`/admin/lab-guidance`)
- Upload lab work guidance documents
- Organize by course and lab session
- Manage lab materials

### 5. **View Student Submissions** (`/admin/submissions`)
- Access all student submissions
- Filter by academic year
- Download student files
- Review submission history

### 6. **Manage Courses** (`/admin/courses`)
- Add new courses
- Edit existing courses
- Manage course codes

---

## 📋 Quick Access URLs

- **Admin Login**: `/admin/login`
- **Admin Dashboard**: `/admin/dashboard`
- **Manage Resources**: `/admin/resources`
- **Manage Announcements**: `/admin/announcements`
- **Manage Timetable**: `/admin/timetable`
- **Lab Guidance**: `/admin/lab-guidance`
- **Student Submissions**: `/admin/submissions`
- **Manage Courses**: `/admin/courses`

---

## 🔒 Security Notes

1. **Separate Authentication**: Admin login uses a separate authentication flow from student login
2. **College-Specific**: Each college has its own admin password set during college setup
3. **Protected Routes**: All admin pages are protected and require admin authentication
4. **No Email Required**: Admin login only requires college code and admin password

---

## 🆘 Troubleshooting

### "College not found" error
- Verify the college code is correct (case-sensitive)
- Ensure the college has been set up in the system

### "Invalid admin password" error
- Double-check the admin password
- Remember: passwords are case-sensitive
- For demo: use `admin123`

### Cannot access admin pages
- Ensure you logged in through `/admin/login` (not the regular student login)
- Check that you're using the admin password, not a user password

---

## 🎓 First Time Setup

If you're setting up a new college:

1. Go to **College Setup** page (`/college-setup`)
2. Enter college details:
   - College Name
   - College Code (will be used for admin login)
   - Admin Password (will be used for admin login)
3. After setup, use the college code and admin password to login

---

## 📱 Demo Data Initialization

To quickly test the admin features:

1. Visit `/demo-setup`
2. Click **"Initialize Demo Data"**
3. Copy the admin credentials displayed
4. Use them to login at `/admin/login`

Demo includes:
- 1 College (Brunel University - BRU06)
- 1 Admin account
- 3 Student accounts
- 4 Courses
- 3 Announcements
- 6 Timetable entries

---

## 💡 Tips

- **Bookmark Admin Dashboard**: Save `/admin/dashboard` for quick access
- **Use Chrome/Firefox**: For best file upload experience
- **File Size Limits**: Keep uploaded files under 10MB for optimal performance
- **Supported Formats**: PDF, DOC, DOCX, PPT, PPTX for resources and lab guidance

---

## 🔄 Switching Between Admin and Student Views

To switch from admin to student (or vice versa):

1. Logout from current session
2. Navigate to the appropriate login page:
   - Student: `/login`
   - Admin: `/admin/login`
3. Login with the respective credentials

---

**Need Help?** Contact your system administrator or refer to the main documentation.
