# CampusConnect - Quick Start Guide

## 🚀 Getting Started in 3 Steps

### Step 1: Setup Your College (Admin)
1. Open the application
2. Click **"Setup College"**
3. Fill in:
   - College Name
   - Your Name
   - Your Email
   - Admin Password (remember this!)
4. Click **"Setup College"**
5. **IMPORTANT**: Copy and save the generated college code (e.g., `CC4A2B9C`)

### Step 2: Register Students
Share the college code with your students. They should:
1. Click **"Register as Student"**
2. Enter the college code
3. Fill in their details
4. Click **"Register"**
5. Login with their email and password: `student123`

### Step 3: Start Using CampusConnect
- **Admin**: Login with your email and admin password
- **Students**: Login with their email and password `student123`

## 🎯 Key Features to Try

### For Students
1. **Dashboard**: See your overview and quick stats
2. **AI Tools**: 
   - Chat with AI assistant
   - Generate code snippets
   - Take daily programming quiz

### For Admins
1. **Dashboard**: Monitor campus statistics
2. **Management Tools**: Access all admin features (coming soon)

## 🎨 Theme Switcher
Click the sun/moon icon in the header to toggle between light and dark themes.

## 📱 Mobile Friendly
The application works great on mobile devices. Use the menu icon to access navigation.

## ⚠️ Important Notes

### Data Storage
- All data is stored in your browser's localStorage
- Data persists across sessions
- Clearing browser data will reset everything

### Demo Credentials
After setup, you can use:
- **Admin**: Your email + your password
- **Students**: Their email + `student123`

### Supabase Notice
This application uses localStorage because Supabase is currently unavailable. For production use, contact Miaoda support to enable Supabase backend services.

## 🆘 Troubleshooting

### Can't Login?
- Make sure you're using the correct email
- Admin password is what you set during college setup
- Student password is always `student123`

### Lost College Code?
- Check the college setup confirmation screen
- Or check browser localStorage (key: `campusconnect_colleges`)

### Data Lost?
- Don't clear browser cache/cookies
- Data is stored locally in your browser
- No cloud backup available without Supabase

## 📚 More Information
- See `CAMPUSCONNECT_GUIDE.md` for detailed user guide
- See `IMPLEMENTATION_SUMMARY.md` for technical details

## 🎓 Example Workflow

1. **Admin sets up college** → Gets code `CC4A2B9C`
2. **Admin shares code** with students
3. **Students register** using the code
4. **Everyone logs in** and starts using the platform
5. **Students use AI tools** for learning
6. **Admin monitors** campus activity

Enjoy using CampusConnect! 🎉
