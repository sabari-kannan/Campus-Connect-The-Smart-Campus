# Quick Reference: Sample Data Import

## 🚀 Quick Start (3 Steps)

### Step 1: Open Browser Console
1. Open CampusConnect in your browser
2. Press **F12** (or right-click → Inspect)
3. Click the **Console** tab

### Step 2: Run Import Script
1. Open the file: `sample-data/import-csv-data.js`
2. Copy **ALL** the code
3. Paste into the browser console
4. Press **Enter**

### Step 3: Refresh Page
- Press **F5** or click the refresh button
- You should now see all the sample data!

## 🔐 Login Credentials

### MIT (College Code: MIT2024)
```
Admin Login:
  College Code: MIT2024
  Password: Admin@MIT123

Student Logins:
  john.doe@mit.edu / Student123
  jane.smith@mit.edu / Student456
  mike.johnson@mit.edu / Student789
```

### Stanford (College Code: STAN2024)
```
Admin Login:
  College Code: STAN2024
  Password: Admin@Stan456

Student Login:
  sarah.williams@stanford.edu / Student321
```

### Harvard (College Code: HARV2024)
```
Admin Login:
  College Code: HARV2024
  Password: Admin@Harv789

Student Login:
  emily.brown@harvard.edu / Student654
```

## 📊 What Gets Imported

- ✅ 3 Colleges (MIT, Stanford, Harvard)
- ✅ 8 Users (3 admins + 5 students)
- ✅ 11 Courses
- ✅ 7 Announcements
- ✅ 8 Resources
- ✅ 20 Timetable Entries
- ✅ 5 Lab Guidance Documents
- ✅ 5 Student Submissions
- ✅ 7 Quiz Questions
- ✅ 8 Quiz Attempts

## 🧹 Clear All Data (If Needed)

To start fresh, run this in the browser console:
```javascript
localStorage.clear();
location.reload();
```

## 📁 CSV Files Available

All data is also available in CSV format in the `sample-data/` folder:
- `colleges.csv`
- `users.csv`
- `courses.csv`
- `announcements.csv`
- `resources.csv`
- `timetables.csv`
- `lab_guidance.csv`
- `submissions.csv`
- `quiz_questions.csv`
- `quiz_attempts.csv`

## 💡 Tips

1. **Import once** - Running the script multiple times will overwrite data
2. **Backup first** - If you have existing data, export it before importing
3. **Refresh required** - Always refresh the page after importing
4. **Check console** - Look for success messages in the console

## ❓ Troubleshooting

**Problem**: Nothing happens after running the script
- **Solution**: Make sure you copied the ENTIRE script, including the last line

**Problem**: Data doesn't appear after refresh
- **Solution**: Check browser console for errors, try clearing cache

**Problem**: Login doesn't work
- **Solution**: Make sure you refreshed the page after import

**Problem**: Want to start over
- **Solution**: Run `localStorage.clear()` in console, then import again

## 📖 Full Documentation

For complete details, see:
- `sample-data/README.md` - Full documentation
- `LOCALSTORAGE_README.md` - localStorage usage guide
- `DATABASE_REMOVAL_SUMMARY.md` - Technical details

---

**Need Help?** Check the browser console for detailed import logs!
