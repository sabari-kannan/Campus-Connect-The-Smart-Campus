# Quick Database Connection Test

## Purpose
This document helps you verify that your application can connect to the Supabase database.

## Test 1: Check Environment Variables

Open your browser console and type:
```javascript
console.log('Supabase URL:', import.meta.env.VITE_SUPABASE_URL);
console.log('Supabase Key exists:', !!import.meta.env.VITE_SUPABASE_ANON_KEY);
```

**Expected Output**:
```
Supabase URL: https://snbjebpkgdycknrsnccz.supabase.co
Supabase Key exists: true
```

**If you see `undefined`**: Environment variables are not loaded. Restart your dev server.

## Test 2: Check Supabase Client

In browser console:
```javascript
import { supabase } from './src/db/supabase';
console.log('Supabase client:', supabase);
```

**Expected**: Should show an object with methods like `from`, `auth`, `storage`, etc.

**If you see an error**: Supabase client is not properly initialized.

## Test 3: Test Database Query

In browser console:
```javascript
import { supabase } from './src/db/supabase';
const { data, error } = await supabase.from('colleges').select('count');
console.log('Query result:', { data, error });
```

**Expected Output**:
```
Query result: { data: [{count: 0}], error: null }
```

**If you see an error**: Database connection is not working.

## Test 4: Test College Creation (From Console)

In browser console:
```javascript
import { createCollege } from './src/db/api';

try {
  const college = await createCollege({
    name: 'Console Test College',
    code: 'CONSOLE123',
    adminPassword: 'testpass123'
  });
  console.log('✅ College created:', college);
} catch (error) {
  console.error('❌ Error:', error.message);
}
```

**Expected**: Should create a college and return the college object.

**If you see an error**: The error message will tell you exactly what's wrong.

## Test 5: Test User Creation (From Console)

First, create a college (Test 4), then:
```javascript
import { createUser } from './src/db/api';

try {
  const user = await createUser({
    email: 'console@test.com',
    password: 'testpass123',
    name: 'Console Test User',
    role: 'admin',
    collegeId: '<paste-college-id-from-test-4>'
  });
  console.log('✅ User created:', user);
} catch (error) {
  console.error('❌ Error:', error.message);
}
```

**Expected**: Should create a user and return the user object.

## Common Issues and Solutions

### Issue: "import statements are only supported in modules"
**Solution**: You're trying to run this in the wrong console. These tests should be run in the browser console while your app is running, not in the terminal.

### Issue: "Cannot find module"
**Solution**: Make sure you're on a page where the app is loaded. Try the login page.

### Issue: "Failed to fetch"
**Solution**: 
1. Check your internet connection
2. Verify Supabase project is not paused
3. Check if any browser extension is blocking requests

### Issue: "Missing Supabase environment variables"
**Solution**: 
1. Verify `.env` file exists in project root
2. Restart your development server
3. Hard refresh your browser (Ctrl+Shift+R)

## Automated Test Page

If you want a visual test page, I can create one for you. Just ask!

## What to Do If Tests Fail

1. **Copy the exact error message** from the console
2. **Note which test failed** (Test 1, 2, 3, 4, or 5)
3. **Share both pieces of information** so I can help fix it

## Success Indicators

If all tests pass, you should see:
- ✅ Environment variables are loaded
- ✅ Supabase client is initialized
- ✅ Database queries work
- ✅ College creation works
- ✅ User creation works

If all these pass but the UI still doesn't work, the issue is in the form handling or React components, not the database connection.
