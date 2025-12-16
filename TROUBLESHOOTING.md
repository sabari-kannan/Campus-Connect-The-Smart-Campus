# 🔧 CampusConnect Troubleshooting Guide

## Issue: Course Names Not Showing in Dropdowns

### Problem Description
Course names are not appearing in the dropdown menus in:
- Resources uploading section (`/admin/resources`)
- Timetable management section (`/admin/timetable`)

### Root Cause
The courses may not be loaded properly due to:
1. Demo data not initialized
2. Browser cache issues
3. localStorage not populated

### Solution Steps

#### Step 1: Verify Demo Data Initialization
1. Open browser console (F12)
2. Navigate to `/demo-setup`
3. Click "Initialize Demo Data"
4. Check console for success message: `✅ Demo data initialized successfully!`

#### Step 2: Verify Courses in localStorage
Open browser console and run:
```javascript
// Check if courses exist
const courses = JSON.parse(localStorage.getItem('courses') || '[]');
console.log('Courses:', courses);
console.log('Total courses:', courses.length);
```

Expected output: 20 courses

#### Step 3: Clear Browser Cache and Reinitialize
If courses are missing:
```javascript
// Clear all data
localStorage.clear();

// Refresh page and go to /demo-setup
// Click "Initialize Demo Data"
```

#### Step 4: Verify Course Loading in Admin Pages
Open browser console and check for errors:
```javascript
// In /admin/resources or /admin/timetable
// Check if courses are loaded
console.log('Courses loaded:', courses);
```

### Quick Fix Commands

**Check localStorage:**
```javascript
// View all storage keys
Object.keys(localStorage);

// View courses
JSON.parse(localStorage.getItem('courses') || '[]');

// View college
JSON.parse(localStorage.getItem('colleges') || '[]');
```

**Reinitialize Demo Data:**
```javascript
// Clear and reinitialize
localStorage.clear();
// Then visit /demo-setup and click "Initialize Demo Data"
```

### Expected Behavior

**After Initialization:**
- 20 courses should be available
- Course dropdown should show all course names
- Selecting a course should work properly

**Course List (20 courses):**
1. Computer Science
2. Software Engineering
3. Information Technology
4. Data Science
5. Artificial Intelligence
6. Cyber Security
7. Business Administration
8. Mechanical Engineering
9. Electrical Engineering
10. Civil Engineering
11. Electronics and Communication
12. Biotechnology
13. Mathematics
14. Physics
15. Chemistry
16. Economics
17. Psychology
18. English Literature
19. Nursing
20. Architecture

### Verification Checklist

- [ ] Demo data initialized successfully
- [ ] 20 courses in localStorage
- [ ] College exists with code BRU06
- [ ] Admin login works (BRU06 / admin123)
- [ ] Course dropdown shows all 20 courses
- [ ] Can select a course from dropdown
- [ ] Can upload resources with selected course
- [ ] Can edit timetable with selected course

### Additional Debugging

**Check if courses are filtered by collegeId:**
```javascript
// Get current user's collegeId
const user = JSON.parse(localStorage.getItem('currentUser') || '{}');
console.log('User collegeId:', user.collegeId);

// Get courses for this college
const allCourses = JSON.parse(localStorage.getItem('courses') || '[]');
const collegeCourses = allCourses.filter(c => c.collegeId === user.collegeId);
console.log('College courses:', collegeCourses);
```

### Common Issues

#### Issue 1: Empty Dropdown
**Symptom:** Dropdown shows "Select course" but no options
**Solution:** 
1. Check if courses exist in localStorage
2. Verify collegeId matches between user and courses
3. Reinitialize demo data

#### Issue 2: Courses Not Persisting
**Symptom:** Courses disappear after page refresh
**Solution:**
1. Check browser localStorage quota
2. Verify no browser extensions blocking localStorage
3. Try incognito mode

#### Issue 3: Wrong College ID
**Symptom:** Courses exist but don't show for current user
**Solution:**
```javascript
// Check collegeId mismatch
const user = JSON.parse(localStorage.getItem('currentUser') || '{}');
const courses = JSON.parse(localStorage.getItem('courses') || '[]');
console.log('User college:', user.collegeId);
console.log('Course colleges:', [...new Set(courses.map(c => c.collegeId))]);
```

### Firebase Mode

If using Firebase instead of localStorage:

**Check Firebase Connection:**
```javascript
// In browser console
console.log('Firebase config:', import.meta.env.VITE_FIREBASE_API_KEY);
```

**Verify Firestore Data:**
1. Open Firebase Console
2. Go to Firestore Database
3. Check `courses` collection
4. Verify documents exist with correct collegeId

### Contact Support

If issues persist after following all steps:
1. Export your database (use Database Viewer)
2. Check browser console for errors
3. Note your browser version and OS
4. Provide steps to reproduce the issue

---

**Last Updated:** 2025-12-16
**Version:** 1.0.0
