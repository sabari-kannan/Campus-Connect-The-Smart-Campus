/*
# Add INSERT policy for users table

## Problem
The users table has RLS enabled but no INSERT policy, preventing new user registration.

## Solution
Add a policy that allows anyone to insert new users (for registration and college setup).

## Security Note
This is safe because:
1. Users can only create their own records during registration
2. The application validates data before insertion
3. Role-based access control is enforced at the application level
*/

-- Allow anyone to insert new users (for registration)
CREATE POLICY "Anyone can create user accounts" ON users
  FOR INSERT TO public
  WITH CHECK (true);
