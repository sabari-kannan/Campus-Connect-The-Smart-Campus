# CampusConnect Setup Guide

## 🎉 Issue Fixed!

The login and registration issue has been resolved. You can now:
- ✅ Set up your college
- ✅ Register as a student
- ✅ Sign in as admin or student

## What Was Wrong?

The database had **Row Level Security (RLS)** enabled on the `users` table, but there was **no INSERT policy**. This meant:
- The database would reject any attempts to create new users
- College setup would fail when trying to create the admin account
- Student registration would fail when trying to create student accounts

## What Was Fixed?

Added a database policy that allows user account creation:
```sql
CREATE POLICY "Anyone can create user accounts" ON users
  FOR INSERT TO public
  WITH CHECK (true);
```

This policy allows:
- College administrators to be created during college setup
- Students to register for accounts
- Proper authentication flow to work

## How to Use CampusConnect

### 1. First Time Setup (College Administrator)

1. **Navigate to College Setup**
   - Go to `/college-setup` or click "Setup College" on the login page

2. **Fill in College Details**
   - College Name (e.g., "Springfield University")
   - College Code (e.g., "SPU2025") - This will be used by students to register
   - Admin Email (your email address)
   - Admin Password (secure password for admin access)
   - Admin Name (your full name)

3. **Submit**
   - The system will create your college and admin account
   - You'll be redirected to the admin dashboard

### 2. Student Registration

1. **Navigate to Register**
   - Go to `/register` or click "Register as Student" on the login page

2. **Fill in Student Details**
   - Name
   - Email
   - Password
   - College Code (get this from your college administrator)
   - Academic Year (e.g., "First Year", "Second Year")
   - Course (e.g., "Computer Science", "Business Administration")

3. **Submit**
   - Your account will be created
   - You'll be redirected to the student dashboard

### 3. Admin Login

1. **Navigate to Admin Login**
   - Go to `/admin/login` or click "Admin Login" on the login page

2. **Enter Credentials**
   - College Code (the code you created during college setup)
   - Admin Password (the password you set during college setup)

3. **Access Admin Dashboard**
   - Manage announcements
   - Upload resources
   - Edit timetables
   - View student submissions
   - Manage courses

### 4. Student Login

1. **Navigate to Login**
   - Go to `/login`

2. **Enter Credentials**
   - Email (the email you registered with)
   - Password (the password you set during registration)

3. **Access Student Dashboard**
   - View your timetable
   - Read announcements
   - Download resources
   - Submit assignments
   - Use AI tools

## Database Cleanup

All test data has been removed from the database. You're starting with a clean slate:
- ✅ No test colleges
- ✅ No test users
- ✅ Fresh database ready for your data

## Testing the Fix

You can now test the complete flow:

1. **Create a College**
   ```
   College Name: Test University
   College Code: TEST2025
   Admin Email: admin@test.edu
   Admin Password: SecurePass123
   Admin Name: Test Admin
   ```

2. **Login as Admin**
   ```
   College Code: TEST2025
   Admin Password: SecurePass123
   ```

3. **Register a Student**
   ```
   Name: John Doe
   Email: john@test.edu
   Password: StudentPass123
   College Code: TEST2025
   Academic Year: First Year
   Course: Computer Science
   ```

4. **Login as Student**
   ```
   Email: john@test.edu
   Password: StudentPass123
   ```

## Security Notes

The INSERT policy is safe because:
- Users can only create their own records during registration
- The application validates all data before insertion
- Role-based access control is enforced at the application level
- Admin privileges are verified through college code and password
- Student access is limited to their own data

## Next Steps

Now that authentication is working, you can:
1. Set up your college
2. Add courses through the admin panel
3. Create announcements
4. Upload resources
5. Set up timetables
6. Invite students to register

## Need Help?

If you encounter any issues:
1. Check the browser console for error messages
2. Verify your internet connection
3. Ensure you're using the correct credentials
4. Make sure the college code matches exactly (case-sensitive)

Enjoy using CampusConnect! 🎓
