# 🔥 Firebase Real-Time Database Setup Guide

## Overview

CampusConnect now supports Firebase Firestore for real-time data synchronization. This guide will help you set up Firebase and migrate from localStorage to cloud-based storage.

## Why Firebase?

✅ **Real-time synchronization** across all devices
✅ **Cloud storage** - data persists beyond browser
✅ **Multi-user access** - instant updates for all users
✅ **Scalable** - handles growing data needs
✅ **Secure** - built-in security rules
✅ **Offline support** - works without internet

## Step 1: Create Firebase Project

### 1.1 Go to Firebase Console
Visit: https://console.firebase.google.com/

### 1.2 Create New Project
1. Click **"Add project"**
2. Enter project name: `campusconnect` (or your preferred name)
3. Click **Continue**
4. Disable Google Analytics (optional)
5. Click **Create project**
6. Wait for project creation
7. Click **Continue**

## Step 2: Register Web App

### 2.1 Add Web App
1. In Firebase Console, click the **Web icon** (</>)
2. Enter app nickname: `CampusConnect Web`
3. **Check** "Also set up Firebase Hosting" (optional)
4. Click **Register app**

### 2.2 Copy Configuration
You'll see a configuration object like this:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "campusconnect-xxxxx.firebaseapp.com",
  projectId: "campusconnect-xxxxx",
  storageBucket: "campusconnect-xxxxx.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef123456789",
  databaseURL: "https://campusconnect-xxxxx-default-rtdb.firebaseio.com"
};
```

**Keep this window open** - you'll need these values!

## Step 3: Enable Firestore Database

### 3.1 Create Firestore Database
1. In Firebase Console sidebar, click **"Firestore Database"**
2. Click **"Create database"**
3. Select **"Start in test mode"** (for development)
4. Choose a location (select closest to your users)
5. Click **"Enable"**

### 3.2 Set Up Security Rules
1. Go to **"Rules"** tab
2. Replace with these rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow read access to all authenticated users
    match /{document=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    
    // Colleges collection
    match /colleges/{collegeId} {
      allow read: if true;
      allow write: if true; // Adjust based on your needs
    }
    
    // Users collection
    match /users/{userId} {
      allow read: if true;
      allow write: if true;
    }
    
    // Courses collection
    match /courses/{courseId} {
      allow read: if true;
      allow write: if true;
    }
    
    // Announcements collection
    match /announcements/{announcementId} {
      allow read: if true;
      allow write: if true;
    }
    
    // Resources collection
    match /resources/{resourceId} {
      allow read: if true;
      allow write: if true;
    }
    
    // Timetable collection
    match /timetable/{entryId} {
      allow read: if true;
      allow write: if true;
    }
    
    // Submissions collection
    match /submissions/{submissionId} {
      allow read: if true;
      allow write: if true;
    }
    
    // Lab Guidance collection
    match /labGuidance/{guidanceId} {
      allow read: if true;
      allow write: if true;
    }
  }
}
```

3. Click **"Publish"**

**⚠️ Note**: These rules allow all access for development. For production, implement proper authentication-based rules.

## Step 4: Configure Environment Variables

### 4.1 Create .env File
In your project root, create a `.env` file:

```bash
cp .env.example .env
```

### 4.2 Add Firebase Credentials
Edit `.env` and paste your Firebase configuration:

```env
VITE_FIREBASE_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
VITE_FIREBASE_AUTH_DOMAIN=campusconnect-xxxxx.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=campusconnect-xxxxx
VITE_FIREBASE_STORAGE_BUCKET=campusconnect-xxxxx.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
VITE_FIREBASE_APP_ID=1:123456789012:web:abcdef123456789
VITE_FIREBASE_DATABASE_URL=https://campusconnect-xxxxx-default-rtdb.firebaseio.com
```

**Replace** the `xxxxx` values with your actual Firebase configuration!

### 4.3 Restart Development Server
```bash
npm run dev
```

## Step 5: Migrate Data from localStorage

### Option A: Manual Migration (Recommended)

1. **Export localStorage data**:
   - Login as admin
   - Go to `/admin/database`
   - Click **"Export"** button
   - Save the JSON file

2. **Clear localStorage**:
   - Click **"Clear All"** (after exporting!)

3. **Import to Firebase**:
   - The app will now use Firebase
   - Re-initialize demo data or manually add data

### Option B: Automatic Migration Script

Create a migration script (optional):

```typescript
// src/utils/migrateToFirebase.ts
import { storageService } from '@/services/storage';
import { firebaseStorageService } from '@/services/firebaseStorage';

export async function migrateToFirebase() {
  try {
    // Get all data from localStorage
    const colleges = storageService.getColleges();
    const users = storageService.getUsers();
    const courses = storageService.getCourses();
    const announcements = storageService.getAnnouncements();
    const resources = storageService.getResources();
    const timetable = storageService.getTimetables();
    const submissions = storageService.getSubmissions();
    const labGuidance = storageService.getLabGuidance();

    // Migrate to Firebase
    for (const college of colleges) {
      await firebaseStorageService.addCollege(college);
    }
    for (const user of users) {
      await firebaseStorageService.addUser(user);
    }
    for (const course of courses) {
      await firebaseStorageService.addCourse(course);
    }
    for (const announcement of announcements) {
      await firebaseStorageService.addAnnouncement(announcement);
    }
    for (const resource of resources) {
      await firebaseStorageService.addResource(resource);
    }
    for (const entry of timetable) {
      await firebaseStorageService.addTimetableEntry(entry);
    }
    for (const submission of submissions) {
      await firebaseStorageService.addSubmission(submission);
    }
    for (const guidance of labGuidance) {
      await firebaseStorageService.addLabGuidance(guidance);
    }

    console.log('Migration completed successfully!');
    return true;
  } catch (error) {
    console.error('Migration failed:', error);
    return false;
  }
}
```

## Step 6: Verify Firebase Connection

### 6.1 Check Firebase Console
1. Go to Firebase Console
2. Click **"Firestore Database"**
3. You should see collections appearing as you add data

### 6.2 Test Real-Time Updates
1. Open app in two browser windows
2. Login as admin in one window
3. Add an announcement
4. Check if it appears instantly in the other window

## Real-Time Features

### What's Real-Time?

All data updates are now synchronized in real-time:

✅ **Announcements** - Instant campus-wide notifications
✅ **Resources** - New materials appear immediately
✅ **Timetable** - Schedule changes update live
✅ **Submissions** - Admins see submissions instantly
✅ **Courses** - New courses available immediately
✅ **Users** - User changes reflect everywhere

### How It Works

The app uses Firebase's `onSnapshot` listeners:

```typescript
// Example: Real-time announcements
firebaseStorageService.onAnnouncementsChange((announcements) => {
  // This callback fires whenever announcements change
  setAnnouncements(announcements);
}, collegeId);
```

## Switching Between localStorage and Firebase

### Use localStorage (Offline Mode)
```typescript
import { storageService } from '@/services/storage';

// Use localStorage methods
const colleges = storageService.getColleges();
```

### Use Firebase (Real-Time Mode)
```typescript
import { firebaseStorageService } from '@/services/firebaseStorage';

// Use Firebase methods
const colleges = await firebaseStorageService.getColleges();

// With real-time listener
firebaseStorageService.onCollegesChange((colleges) => {
  console.log('Colleges updated:', colleges);
});
```

## Production Security Rules

For production, use stricter security rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Helper functions
    function isSignedIn() {
      return request.auth != null;
    }
    
    function isAdmin(collegeId) {
      return isSignedIn() && 
             get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin' &&
             get(/databases/$(database)/documents/users/$(request.auth.uid)).data.collegeId == collegeId;
    }
    
    function isOwner(userId) {
      return isSignedIn() && request.auth.uid == userId;
    }
    
    // Colleges - public read, admin write
    match /colleges/{collegeId} {
      allow read: if true;
      allow write: if isAdmin(collegeId);
    }
    
    // Users - authenticated read, owner/admin write
    match /users/{userId} {
      allow read: if isSignedIn();
      allow write: if isOwner(userId) || isAdmin(resource.data.collegeId);
    }
    
    // Courses - public read, admin write
    match /courses/{courseId} {
      allow read: if true;
      allow write: if isAdmin(resource.data.collegeId);
    }
    
    // Announcements - public read, admin write
    match /announcements/{announcementId} {
      allow read: if true;
      allow write: if isAdmin(resource.data.collegeId);
    }
    
    // Resources - authenticated read, admin write
    match /resources/{resourceId} {
      allow read: if isSignedIn();
      allow write: if isAdmin(resource.data.collegeId);
    }
    
    // Timetable - authenticated read, admin write
    match /timetable/{entryId} {
      allow read: if isSignedIn();
      allow write: if isAdmin(resource.data.collegeId);
    }
    
    // Submissions - owner read/write, admin read
    match /submissions/{submissionId} {
      allow read: if isOwner(resource.data.studentId) || isAdmin(resource.data.collegeId);
      allow write: if isOwner(resource.data.studentId);
    }
    
    // Lab Guidance - authenticated read, admin write
    match /labGuidance/{guidanceId} {
      allow read: if isSignedIn();
      allow write: if isAdmin(resource.data.collegeId);
    }
  }
}
```

## Troubleshooting

### Error: "Firebase not initialized"
- Check `.env` file exists
- Verify all Firebase credentials are correct
- Restart development server

### Error: "Permission denied"
- Check Firestore security rules
- Ensure rules are published
- Verify user authentication

### Data not syncing
- Check internet connection
- Open browser console for errors
- Verify Firebase project is active
- Check Firestore usage limits

### Slow performance
- Implement pagination for large datasets
- Use indexes for complex queries
- Optimize security rules
- Consider upgrading Firebase plan

## Cost Considerations

### Free Tier Limits (Spark Plan)
- **Stored data**: 1 GB
- **Document reads**: 50,000/day
- **Document writes**: 20,000/day
- **Document deletes**: 20,000/day

### Monitoring Usage
1. Go to Firebase Console
2. Click **"Usage and billing"**
3. Monitor your usage
4. Set up budget alerts

### Optimization Tips
- Cache data locally when possible
- Use pagination for large lists
- Implement data cleanup policies
- Compress large files before upload

## Next Steps

1. ✅ Set up Firebase project
2. ✅ Configure environment variables
3. ✅ Migrate existing data
4. ✅ Test real-time features
5. ⬜ Implement production security rules
6. ⬜ Set up Firebase Authentication (optional)
7. ⬜ Configure Firebase Storage for files
8. ⬜ Set up monitoring and alerts

## Additional Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [Firestore Security Rules](https://firebase.google.com/docs/firestore/security/get-started)
- [Firebase Pricing](https://firebase.google.com/pricing)
- [Firebase Console](https://console.firebase.google.com/)

---

**Need Help?** Check the Firebase documentation or contact your system administrator.
