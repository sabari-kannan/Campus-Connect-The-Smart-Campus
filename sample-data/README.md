# Welcome to Your Miaoda Project
Miaoda Application Link URL
    URL:https://medo.dev/projects/app-89lwt16m2gw1

# CampusConnect Sample Database CSV Files

This folder contains sample data for the CampusConnect application in CSV format. You can use these files to populate your localStorage database with realistic test data.

## 📁 Files Included

### 1. **colleges.csv**
Contains college/university information:
- **Colleges**: MIT, Stanford, Harvard
- **Fields**: id, name, code, adminPassword, createdAt
- **Records**: 3 colleges

### 2. **users.csv**
Contains user accounts (admins and students):
- **Admins**: 3 (one per college)
- **Students**: 5 across different colleges
- **Fields**: id, email, password, name, role, collegeId, course, year, createdAt
- **Records**: 8 users total

### 3. **courses.csv**
Contains course offerings:
- **MIT**: Computer Science, Electrical Engineering, Mechanical Engineering, Mathematics, Physics
- **Stanford**: Data Science, Artificial Intelligence, Machine Learning
- **Harvard**: Business Administration, Economics, Finance
- **Fields**: id, name, code, collegeId, createdAt
- **Records**: 11 courses

### 4. **announcements.csv**
Contains campus announcements:
- Welcome messages, event notifications, maintenance alerts
- **Fields**: id, title, content, imageUrl, collegeId, createdAt
- **Records**: 7 announcements

### 5. **resources.csv**
Contains educational resources (lecture notes, past papers, lab manuals):
- **Fields**: id, title, description, course, year, type, fileUrl, fileSize, collegeId, uploadedBy, createdAt
- **Records**: 8 resources

### 6. **timetables.csv**
Contains class schedules:
- Weekly schedules for different courses and years
- **Fields**: id, course, year, day, startTime, endTime, room, instructor, collegeId, createdAt
- **Records**: 20 timetable entries

### 7. **lab_guidance.csv**
Contains lab guidance documents:
- **Fields**: id, title, description, course, labNumber, fileUrl, fileSize, collegeId, uploadedBy, createdAt
- **Records**: 5 lab guidance documents

### 8. **submissions.csv**
Contains student submissions:
- **Fields**: id, title, description, fileUrl, fileSize, studentId, collegeId, createdAt
- **Records**: 5 submissions

### 9. **quiz_questions.csv**
Contains quiz questions:
- **Fields**: id, question, options, correctAnswer, explanation, difficulty, topic, collegeId, createdAt
- **Records**: 7 quiz questions

### 10. **quiz_attempts.csv**
Contains student quiz attempts:
- **Fields**: id, questionId, studentId, selectedAnswer, isCorrect, attemptedAt
- **Records**: 8 quiz attempts

## 🔐 Test Credentials

### MIT (College Code: MIT2024)
**Admin Login:**
- College Code: `MIT2024`
- Admin Password: `Admin@MIT123`

**Student Logins:**
- Email: `john.doe@mit.edu` | Password: `Student123` | Course: Computer Science, Year 3
- Email: `jane.smith@mit.edu` | Password: `Student456` | Course: Electrical Engineering, Year 2
- Email: `mike.johnson@mit.edu` | Password: `Student789` | Course: Mechanical Engineering, Year 4

### Stanford (College Code: STAN2024)
**Admin Login:**
- College Code: `STAN2024`
- Admin Password: `Admin@Stan456`

**Student Login:**
- Email: `sarah.williams@stanford.edu` | Password: `Student321` | Course: Data Science, Year 1

### Harvard (College Code: HARV2024)
**Admin Login:**
- College Code: `HARV2024`
- Admin Password: `Admin@Harv789`

**Student Login:**
- Email: `emily.brown@harvard.edu` | Password: `Student654` | Course: Business Administration, Year 2

## 📊 Data Statistics

- **Total Colleges**: 3
- **Total Users**: 8 (3 admins + 5 students)
- **Total Courses**: 11
- **Total Announcements**: 7
- **Total Resources**: 8
- **Total Timetable Entries**: 20
- **Total Lab Guidance**: 5
- **Total Submissions**: 5
- **Total Quiz Questions**: 7
- **Total Quiz Attempts**: 8

## 🚀 How to Import Data

### Option 1: Manual Import via Browser Console

1. Open your CampusConnect application in the browser
2. Open Browser Developer Tools (F12)
3. Go to the Console tab
4. Copy and paste the import script from `import-csv-data.js`
5. Press Enter to execute

### Option 2: Use the Import Tool (if available)

If the application has a built-in import feature:
1. Navigate to Admin Dashboard
2. Look for "Import Data" or "Database Management"
3. Upload the CSV files
4. Confirm the import

### Option 3: Manual Entry

You can manually create accounts using the credentials above:
1. Go to College Setup and create a college
2. Register students using the college code
3. Login and start using the application

## 📝 CSV Format Notes

- **Date Format**: ISO 8601 format (e.g., `2024-01-15T08:00:00.000Z`)
- **IDs**: UUID format (e.g., `1a2b3c4d-5e6f-7g8h-9i0j-1k2l3m4n5o6p`)
- **Arrays**: JSON array format for quiz options (e.g., `["Option 1", "Option 2"]`)
- **Empty Fields**: Represented by empty string or omitted
- **File URLs**: Example URLs (replace with actual URLs in production)
- **File Sizes**: Human-readable format (e.g., `2.5 MB`, `850 KB`)

## 🔄 Relationships

### College → Users
- Each user belongs to one college (via `collegeId`)
- Admins have `role: admin`, Students have `role: student`

### College → Courses
- Each course belongs to one college (via `collegeId`)

### College → Announcements
- Each announcement belongs to one college (via `collegeId`)

### College → Resources
- Each resource belongs to one college (via `collegeId`)
- Resources are uploaded by users (via `uploadedBy`)

### College → Timetables
- Each timetable entry belongs to one college (via `collegeId`)

### College → Lab Guidance
- Each lab guidance belongs to one college (via `collegeId`)
- Lab guidance is uploaded by users (via `uploadedBy`)

### Student → Submissions
- Each submission belongs to one student (via `studentId`)
- Each submission belongs to one college (via `collegeId`)

### Student → Quiz Attempts
- Each quiz attempt belongs to one student (via `studentId`)
- Each quiz attempt references one question (via `questionId`)

## 🛠️ Customization

To customize the data:

1. **Edit CSV files** in any spreadsheet application (Excel, Google Sheets, etc.)
2. **Maintain the column structure** - don't change column names
3. **Keep ID references consistent** - ensure foreign keys match
4. **Use proper date format** - ISO 8601 format
5. **Generate new UUIDs** - use online UUID generator or `crypto.randomUUID()` in browser console

## ⚠️ Important Notes

- **Backup First**: Before importing, backup your existing localStorage data
- **Clear Data**: Consider clearing existing data before importing to avoid conflicts
- **ID Conflicts**: Ensure IDs don't conflict with existing data
- **File URLs**: The file URLs in the CSV are examples - replace with actual URLs
- **Passwords**: These are test passwords - use secure passwords in production
- **Data Privacy**: This is sample data - don't use real personal information

## 🧪 Testing Scenarios

With this sample data, you can test:

1. **Multi-college setup** - Three different colleges with separate data
2. **Role-based access** - Admin and student roles with different permissions
3. **Course management** - Multiple courses across different colleges
4. **Announcements** - Campus-wide communication
5. **Resource library** - Document management and categorization
6. **Timetable system** - Class scheduling across different days and times
7. **Lab guidance** - Lab-specific documentation
8. **Student submissions** - Assignment submission tracking
9. **Quiz system** - Questions, answers, and student attempts
10. **Cross-year data** - Students and courses across different academic years

## 📞 Support

If you encounter issues with the CSV data:
1. Check the CSV format is correct (no extra commas, proper quotes)
2. Verify all IDs are unique
3. Ensure foreign key relationships are valid
4. Check date formats are ISO 8601
5. Validate JSON arrays in quiz options

## 🔗 Related Files

- `import-csv-data.js` - JavaScript import script
- `LOCALSTORAGE_README.md` - localStorage usage guide
- `DATABASE_REMOVAL_SUMMARY.md` - Technical documentation

---

**Last Updated**: 2024-12-22
**Version**: 1.0
**Compatible with**: CampusConnect localStorage version
