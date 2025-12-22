# CampusConnect - localStorage Version

## Overview
CampusConnect is now using **localStorage** for all data storage instead of Supabase database. All data is stored locally in your browser.

## What Changed

### Removed
- ❌ Supabase database integration
- ❌ All database migration files
- ❌ `src/db/` folder (supabase.ts, api.ts)
- ❌ `@supabase/supabase-js` package
- ❌ Supabase environment variables
- ❌ Database-related documentation files

### Updated
- ✅ `CollegeSetup.tsx` - Now uses localStorage
- ✅ `Register.tsx` - Now uses localStorage
- ✅ `AuthContext.tsx` - Now uses localStorage
- ✅ All authentication flows work with localStorage

### Kept
- ✅ `src/services/storage.ts` - localStorage service (already existed)
- ✅ All UI components and pages
- ✅ All application features

## How It Works

All data is now stored in your browser's localStorage using these keys:
- `campusconnect_users` - User accounts
- `campusconnect_colleges` - College information
- `campusconnect_courses` - Course data
- `campusconnect_announcements` - Announcements
- `campusconnect_resources` - Resources
- `campusconnect_timetables` - Timetable entries
- `campusconnect_submissions` - Student submissions
- `campusconnect_lab_guidance` - Lab guidance documents
- `campusconnect_quiz_questions` - Quiz questions
- `campusconnect_quiz_attempts` - Quiz attempts
- `campusconnect_current_user` - Currently logged-in user

## Getting Started

### 1. College Setup
1. Go to the College Setup page
2. Fill in:
   - College Name
   - College Code (or click "Generate")
   - Admin Name
   - Admin Email
   - Admin Password
3. Click "Setup College"
4. Your college is now created and stored in localStorage

### 2. Student Registration
1. Go to the Register page
2. Enter the college code
3. Fill in your details
4. Click "Register"
5. Your account is created and stored in localStorage

### 3. Login
- **Students**: Use email and password
- **Admins**: Use college code and admin password

## Important Notes

### Data Persistence
- ⚠️ **Data is stored in your browser only**
- ⚠️ **Clearing browser data will delete all information**
- ⚠️ **Data is not shared between browsers or devices**
- ⚠️ **No backup or recovery available**

### Limitations
- Data is local to your browser
- No real-time synchronization
- No multi-device access
- Limited storage capacity (typically 5-10MB)

### Best Practices
1. **Don't clear browser cache** if you want to keep your data
2. **Use the same browser** for consistent access
3. **Export important data** if needed (future feature)
4. **Test in one browser** before sharing with others

## Development

### Run the Application
```bash
pnpm install
pnpm run dev
```

### Clear All Data
To reset the application and clear all data:
```javascript
// In browser console:
localStorage.clear();
// Then refresh the page
```

### View Stored Data
To see what's stored:
```javascript
// In browser console:
console.log('Users:', localStorage.getItem('campusconnect_users'));
console.log('Colleges:', localStorage.getItem('campusconnect_colleges'));
console.log('Current User:', localStorage.getItem('campusconnect_current_user'));
```

## Features

All features work exactly as before, just with localStorage instead of a database:

- ✅ College Setup
- ✅ Student Registration
- ✅ Admin Login
- ✅ Student Login
- ✅ Dashboard
- ✅ Announcements
- ✅ Resources
- ✅ Timetables
- ✅ Lab Guidance
- ✅ Submissions
- ✅ Course Management
- ✅ User Settings
- ✅ AI Tools

## Troubleshooting

### "College code already taken"
- The code exists in localStorage
- Use a different code or clear localStorage

### "User not found"
- Make sure you registered first
- Check if localStorage was cleared

### "College not found"
- The college was deleted or localStorage was cleared
- Set up the college again

### Data disappeared
- Browser cache was cleared
- Using a different browser or incognito mode
- localStorage was manually cleared

## Migration Back to Database

If you want to migrate back to a database solution in the future:
1. The `storageService` interface is already defined
2. Create a new database adapter (Supabase, Firebase, etc.)
3. Replace `storageService` calls with database calls
4. The rest of the application will work without changes

## Support

For issues or questions:
1. Check browser console for errors
2. Verify localStorage is enabled in your browser
3. Try clearing localStorage and starting fresh
4. Check if you're using a supported browser (Chrome, Firefox, Safari, Edge)
