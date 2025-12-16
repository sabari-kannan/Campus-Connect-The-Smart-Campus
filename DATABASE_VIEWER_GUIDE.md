# 🗄️ Database Viewer Guide

## Overview

The Database Viewer is a powerful admin tool that allows you to view, export, import, and manage all data stored in the CampusConnect application's localStorage.

## Access

**URL**: `/admin/database`

**Requirements**: Admin authentication required

## Features

### 📊 Data Statistics Dashboard

View real-time counts of all data entities:
- **Colleges**: Total registered colleges
- **Users**: All students and admins
- **Courses**: Available courses
- **Announcements**: Campus announcements
- **Resources**: Uploaded course materials
- **Timetable Entries**: Class schedules
- **Submissions**: Student submissions
- **Lab Guidance**: Lab materials

### 📋 Data Tables

Browse all data in organized tabs:

1. **Colleges Table**
   - College ID, Name, Code
   - Admin Password (encrypted)
   - Creation date

2. **Users Table**
   - User ID, Email, Name
   - Role (student/admin)
   - College ID, Course, Year
   - Creation date

3. **Courses Table**
   - Course ID, Name, Code
   - College ID
   - Creation date

4. **Announcements Table**
   - Announcement ID, Title, Content
   - Image URL (if any)
   - College ID, Creator ID
   - Creation date

5. **Resources Table**
   - Resource ID, Title, Description
   - Course ID, Year, Category
   - File URL, File Name, File Size
   - College ID, Uploader ID
   - Creation date

6. **Timetable Table**
   - Entry ID, Day, Time
   - Subject, Course ID, Year
   - Location, College ID
   - Creation date

7. **Submissions Table**
   - Submission ID, Title, Description
   - File URL, File Name, File Size
   - Student ID, College ID
   - Creation date

8. **Lab Guidance Table**
   - Guidance ID, Title, Description
   - Course ID, Lab Session
   - File URL, File Name, File Size
   - College ID, Uploader ID
   - Creation date

### 💾 Export Database

**Purpose**: Backup all data to a JSON file

**How to use**:
1. Click the **"Export"** button
2. A JSON file will be downloaded automatically
3. Filename format: `campusconnect-database-[timestamp].json`

**What's included**:
- All 8 data tables
- Export timestamp
- Complete data structure

**Use cases**:
- Regular backups
- Data migration
- Development testing
- Disaster recovery

### 📤 Import Database

**Purpose**: Restore data from a previously exported JSON file

**How to use**:
1. Click the **"Import"** button
2. Select a JSON file from your computer
3. Confirm the replacement warning
4. Data will be imported and page will reload

**⚠️ Warning**: 
- This will **REPLACE ALL** existing data
- Cannot be undone
- Make sure to export current data first

**Use cases**:
- Restore from backup
- Load demo data
- Transfer data between environments
- Reset to a previous state

### 🔄 Refresh Data

**Purpose**: Reload data from localStorage

**How to use**:
- Click the **"Refresh"** button
- Data will be reloaded instantly

**Use cases**:
- After making changes in other tabs
- To see latest updates
- After import operations

### 🗑️ Clear All Data

**Purpose**: Delete ALL data from the database

**How to use**:
1. Click the **"Clear All"** button
2. Confirm the first warning
3. Confirm the second warning
4. All data will be deleted
5. You'll be redirected to login page

**⚠️ CRITICAL WARNING**:
- This action is **IRREVERSIBLE**
- Deletes ALL colleges, users, courses, and content
- Export data before clearing
- Use only when necessary

**Use cases**:
- Complete system reset
- Starting fresh
- Removing test data
- Development cleanup

## Data Structure

### Storage Format

All data is stored in browser localStorage with these keys:

```javascript
localStorage.setItem('colleges', JSON.stringify([...]));
localStorage.setItem('users', JSON.stringify([...]));
localStorage.setItem('courses', JSON.stringify([...]));
localStorage.setItem('announcements', JSON.stringify([...]));
localStorage.setItem('resources', JSON.stringify([...]));
localStorage.setItem('timetable', JSON.stringify([...]));
localStorage.setItem('submissions', JSON.stringify([...]));
localStorage.setItem('labGuidance', JSON.stringify([...]));
localStorage.setItem('currentUser', JSON.stringify({...}));
```

### Export File Structure

```json
{
  "colleges": [...],
  "users": [...],
  "courses": [...],
  "announcements": [...],
  "resources": [...],
  "timetable": [...],
  "submissions": [...],
  "labGuidance": [...],
  "exportedAt": "2025-01-15T10:30:00.000Z"
}
```

## Best Practices

### 1. Regular Backups
- Export data weekly
- Store backups in multiple locations
- Label backups with dates
- Keep at least 3 recent backups

### 2. Before Major Changes
- Always export before:
  - Importing new data
  - Clearing data
  - Testing new features
  - System updates

### 3. Data Verification
- Check data counts after import
- Verify critical records exist
- Test login after data changes
- Confirm file uploads work

### 4. Security
- Don't share export files publicly
- Admin passwords are visible in exports
- Store backups securely
- Limit access to database viewer

## Troubleshooting

### Export Not Working
- Check browser download settings
- Ensure popup blocker is disabled
- Try a different browser
- Check available disk space

### Import Fails
- Verify JSON file format
- Check file isn't corrupted
- Ensure file is from CampusConnect export
- Try exporting and re-importing

### Data Not Showing
- Click "Refresh" button
- Check browser console for errors
- Verify localStorage isn't full
- Try clearing browser cache

### Clear All Not Working
- Ensure you confirmed both warnings
- Check browser console
- Try manually clearing localStorage
- Restart browser

## Technical Details

### File Size Considerations

**Base64 Encoding**: 
- Files are stored as base64 strings
- Increases size by ~33%
- 1MB file = ~1.3MB in storage

**localStorage Limits**:
- Most browsers: 5-10MB per domain
- Large files may cause issues
- Monitor total storage usage
- Consider file size limits

### Performance

**Large Datasets**:
- Tables may be slow with 1000+ records
- Export/import may take time
- Consider pagination for large data
- Use filters when browsing

## Quick Reference

| Action | Button | Confirmation | Reversible |
|--------|--------|--------------|------------|
| Export | Download icon | No | N/A |
| Import | Upload icon | Yes (1x) | No |
| Refresh | Refresh icon | No | N/A |
| Clear All | Trash icon | Yes (2x) | No |

## Access from Admin Dashboard

The Database Viewer is accessible from:
1. Admin Dashboard → Quick Actions → "Database Viewer" card
2. Direct URL: `/admin/database`
3. Admin navigation menu (if implemented)

## Important Notes

✅ **DO**:
- Export regularly
- Verify imports
- Check data after changes
- Keep backups safe

❌ **DON'T**:
- Share export files
- Clear without backup
- Import untrusted files
- Exceed storage limits

---

**Need Help?** Contact your system administrator or refer to the main documentation.
