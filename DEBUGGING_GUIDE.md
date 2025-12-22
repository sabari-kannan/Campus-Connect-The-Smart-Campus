# CampusConnect Debugging Guide

## Issue: College Setup Failing

You're experiencing issues setting up a college. This guide will help you identify the exact problem.

## ✅ What I've Verified

1. **Database Connection**: ✅ Working
   - Supabase project is online and accessible
   - Environment variables are correctly configured

2. **Database Schema**: ✅ Correct
   - `colleges` table exists with correct columns
   - `users` table exists with correct columns
   - All required fields are present

3. **Database Permissions**: ✅ Fixed
   - INSERT policy added to `users` table
   - RLS policies are correctly configured

4. **Direct SQL Insertion**: ✅ Working
   - Successfully inserted test college via SQL
   - Successfully inserted test user via SQL
   - Database accepts data correctly

## 🔍 How to Find the Actual Error

The application now shows detailed error messages. When you try to set up a college:

### Step 1: Open Browser Console
1. Open your browser's Developer Tools (F12 or Right-click → Inspect)
2. Go to the **Console** tab
3. Keep it open while you attempt college setup

### Step 2: Attempt College Setup
1. Fill in the college setup form:
   - College Name: `My Test College`
   - College Code: Click "Generate" or enter `TEST2025`
   - Admin Name: `Your Name`
   - Admin Email: `admin@example.com`
   - Admin Password: `password123` (minimum 6 characters)

2. Click "Setup College"

### Step 3: Check the Error Message
The application will now show:
- **Toast Notification**: The main error message
- **Console Log**: Detailed error information with stack trace

## 🐛 Common Errors and Solutions

### Error: "Missing Supabase environment variables"
**Cause**: Environment variables not loaded
**Solution**: 
```bash
# Restart the development server
pnpm run dev
```

### Error: "duplicate key value violates unique constraint"
**Cause**: College code already exists
**Solution**: Use a different college code or click "Generate" for a unique code

### Error: "null value in column violates not-null constraint"
**Cause**: Missing required field
**Solution**: Ensure all required fields are filled:
- College Name
- College Code (minimum 4 characters)
- Admin Name
- Admin Email (valid email format)
- Admin Password (minimum 6 characters)

### Error: "new row violates row-level security policy"
**Cause**: RLS policy blocking insertion
**Solution**: This should be fixed now, but if it persists, check the migration was applied

### Error: "Failed to fetch" or "Network error"
**Cause**: Cannot connect to Supabase
**Solution**: 
1. Check your internet connection
2. Verify Supabase project is not paused
3. Check browser console for CORS errors

## 📋 Information to Provide

If the error persists, please provide:

1. **The exact error message** from the toast notification
2. **The console error** (copy the full error from browser console)
3. **The form data** you're trying to submit (without the password)
4. **Browser and version** you're using

## 🧪 Test Database Connection

You can test if the database connection is working by checking the browser console for any errors when the page loads.

### Expected Behavior:
- No errors in console when page loads
- Form fields are interactive
- "Generate" button creates a random code

### If You See Errors:
- Red errors in console about Supabase → Environment variable issue
- CORS errors → Supabase configuration issue
- 401/403 errors → Authentication/permission issue

## 🔧 Manual Testing

If you want to test the database directly, you can use the Supabase Dashboard:

1. Go to: https://snbjebpkgdycknrsnccz.supabase.co
2. Navigate to Table Editor
3. Try manually inserting a college:
   - Table: `colleges`
   - name: `Test College`
   - code: `TEST123`
   - admin_password: `testpass`

If manual insertion works but the app doesn't, the issue is in the application code.

## 📝 Next Steps

1. **Try the college setup again** with the improved error messages
2. **Copy the exact error** from the console
3. **Share the error message** so I can provide a specific fix

The application is now configured to show you exactly what's going wrong, which will help us fix the issue quickly!

## 🎯 Quick Test Checklist

Before reporting an error, verify:
- [ ] Browser console is open
- [ ] All form fields are filled correctly
- [ ] College code is at least 4 characters
- [ ] Email is in valid format (has @ and domain)
- [ ] Password is at least 6 characters
- [ ] Internet connection is working
- [ ] No ad-blockers or extensions blocking requests

## 💡 Tip

The most common issue is browser caching. Try:
1. Hard refresh: Ctrl+Shift+R (Windows/Linux) or Cmd+Shift+R (Mac)
2. Clear browser cache
3. Try in incognito/private mode
