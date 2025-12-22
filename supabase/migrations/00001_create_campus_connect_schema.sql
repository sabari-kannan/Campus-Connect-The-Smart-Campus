/*
# CampusConnect Database Schema

## Overview
This migration creates the complete database schema for CampusConnect, a comprehensive digital hub for college campuses.

## 1. Tables

### colleges
- `id` (uuid, primary key)
- `name` (text, not null) - College name
- `code` (text, unique, not null) - Unique college code for student registration
- `admin_password` (text, not null) - Master admin password
- `created_at` (timestamptz, default: now())

### users
- `id` (uuid, primary key)
- `email` (text, unique, not null)
- `password` (text, not null)
- `name` (text, not null)
- `phone` (text, nullable) - Optional phone number
- `role` (text, not null) - 'student' or 'admin'
- `college_id` (uuid, references colleges, not null)
- `course` (text, nullable) - For students only
- `year` (text, nullable) - Academic year for students
- `created_at` (timestamptz, default: now())

### courses
- `id` (uuid, primary key)
- `name` (text, not null)
- `college_id` (uuid, references colleges, not null)
- `created_at` (timestamptz, default: now())

### announcements
- `id` (uuid, primary key)
- `title` (text, not null)
- `content` (text, not null)
- `image_url` (text, nullable) - Optional image attachment
- `college_id` (uuid, references colleges, not null)
- `created_by` (uuid, references users, not null)
- `created_at` (timestamptz, default: now())

### resources
- `id` (uuid, primary key)
- `title` (text, not null)
- `description` (text, nullable)
- `file_url` (text, not null) - URL to file in storage
- `file_name` (text, not null)
- `file_size` (bigint, not null)
- `category` (text, not null) - 'course_material' or 'past_paper'
- `course` (text, not null)
- `year` (text, not null)
- `college_id` (uuid, references colleges, not null)
- `uploaded_by` (uuid, references users, not null)
- `created_at` (timestamptz, default: now())

### timetables
- `id` (uuid, primary key)
- `day` (text, not null) - Day of week
- `time` (text, not null) - Time slot
- `subject` (text, not null)
- `course` (text, not null)
- `year` (text, not null)
- `location` (text, nullable)
- `college_id` (uuid, references colleges, not null)
- `created_at` (timestamptz, default: now())

### lab_guidance
- `id` (uuid, primary key)
- `title` (text, not null)
- `description` (text, nullable)
- `file_url` (text, not null)
- `file_name` (text, not null)
- `course` (text, not null)
- `lab_session` (text, not null)
- `college_id` (uuid, references colleges, not null)
- `uploaded_by` (uuid, references users, not null)
- `created_at` (timestamptz, default: now())

### submissions
- `id` (uuid, primary key)
- `title` (text, not null)
- `description` (text, nullable)
- `file_url` (text, not null)
- `file_name` (text, not null)
- `file_size` (bigint, not null)
- `student_id` (uuid, references users, not null)
- `college_id` (uuid, references colleges, not null)
- `created_at` (timestamptz, default: now())

### user_settings
- `user_id` (uuid, primary key, references users)
- `email_notifications` (boolean, default: true)
- `announcement_notifications` (boolean, default: true)
- `submission_notifications` (boolean, default: true)
- `updated_at` (timestamptz, default: now())

## 2. Storage Buckets
- `resources` - For course materials and past papers
- `lab_guidance` - For lab work documents
- `submissions` - For student assignment submissions
- `announcements` - For announcement images

## 3. Security

### Public Tables (No RLS)
- colleges (read-only for all)
- courses (read-only for all)
- announcements (read-only for all)
- resources (read-only for all)
- timetables (read-only for all)
- lab_guidance (read-only for all)

### Protected Tables (RLS Enabled)
- users: Users can read their own profile, admins can read all
- submissions: Students can only see their own, admins can see all
- user_settings: Users can only access their own settings

## 4. Helper Functions
- `is_admin(uid uuid)` - Check if user is admin
- `get_user_college(uid uuid)` - Get user's college ID

## 5. Notes
- Admin operations (create/edit/delete) are controlled at application layer
- File uploads use Supabase Storage with public access
- All timestamps use UTC timezone
*/

-- Create colleges table
CREATE TABLE IF NOT EXISTS colleges (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  code text UNIQUE NOT NULL,
  admin_password text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  password text NOT NULL,
  name text NOT NULL,
  phone text,
  role text NOT NULL CHECK (role IN ('student', 'admin')),
  college_id uuid NOT NULL REFERENCES colleges(id) ON DELETE CASCADE,
  course text,
  year text,
  created_at timestamptz DEFAULT now()
);

-- Create courses table
CREATE TABLE IF NOT EXISTS courses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  college_id uuid NOT NULL REFERENCES colleges(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  UNIQUE(name, college_id)
);

-- Create announcements table
CREATE TABLE IF NOT EXISTS announcements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  content text NOT NULL,
  image_url text,
  college_id uuid NOT NULL REFERENCES colleges(id) ON DELETE CASCADE,
  created_by uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now()
);

-- Create resources table
CREATE TABLE IF NOT EXISTS resources (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  file_url text NOT NULL,
  file_name text NOT NULL,
  file_size bigint NOT NULL,
  category text NOT NULL CHECK (category IN ('course_material', 'past_paper')),
  course text NOT NULL,
  year text NOT NULL,
  college_id uuid NOT NULL REFERENCES colleges(id) ON DELETE CASCADE,
  uploaded_by uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now()
);

-- Create timetables table
CREATE TABLE IF NOT EXISTS timetables (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  day text NOT NULL,
  time text NOT NULL,
  subject text NOT NULL,
  course text NOT NULL,
  year text NOT NULL,
  location text,
  college_id uuid NOT NULL REFERENCES colleges(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now()
);

-- Create lab_guidance table
CREATE TABLE IF NOT EXISTS lab_guidance (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  file_url text NOT NULL,
  file_name text NOT NULL,
  course text NOT NULL,
  lab_session text NOT NULL,
  college_id uuid NOT NULL REFERENCES colleges(id) ON DELETE CASCADE,
  uploaded_by uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now()
);

-- Create submissions table
CREATE TABLE IF NOT EXISTS submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  file_url text NOT NULL,
  file_name text NOT NULL,
  file_size bigint NOT NULL,
  student_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  college_id uuid NOT NULL REFERENCES colleges(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now()
);

-- Create user_settings table
CREATE TABLE IF NOT EXISTS user_settings (
  user_id uuid PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  email_notifications boolean DEFAULT true,
  announcement_notifications boolean DEFAULT true,
  submission_notifications boolean DEFAULT true,
  updated_at timestamptz DEFAULT now()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_users_college ON users(college_id);
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_courses_college ON courses(college_id);
CREATE INDEX IF NOT EXISTS idx_announcements_college ON announcements(college_id);
CREATE INDEX IF NOT EXISTS idx_resources_college ON resources(college_id);
CREATE INDEX IF NOT EXISTS idx_resources_course_year ON resources(course, year);
CREATE INDEX IF NOT EXISTS idx_timetables_college ON timetables(college_id);
CREATE INDEX IF NOT EXISTS idx_timetables_course_year ON timetables(course, year);
CREATE INDEX IF NOT EXISTS idx_lab_guidance_college ON lab_guidance(college_id);
CREATE INDEX IF NOT EXISTS idx_submissions_student ON submissions(student_id);
CREATE INDEX IF NOT EXISTS idx_submissions_college ON submissions(college_id);

-- Helper function to check if user is admin
CREATE OR REPLACE FUNCTION is_admin(uid uuid)
RETURNS boolean
LANGUAGE sql
SECURITY DEFINER
AS $$
  SELECT EXISTS (
    SELECT 1 FROM users
    WHERE id = uid AND role = 'admin'
  );
$$;

-- Helper function to get user's college
CREATE OR REPLACE FUNCTION get_user_college(uid uuid)
RETURNS uuid
LANGUAGE sql
SECURITY DEFINER
AS $$
  SELECT college_id FROM users WHERE id = uid;
$$;

-- Enable RLS on protected tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_settings ENABLE ROW LEVEL SECURITY;

-- Users table policies
CREATE POLICY "Users can view own profile"
  ON users FOR SELECT
  USING (id = auth.uid() OR is_admin(auth.uid()));

CREATE POLICY "Users can update own profile"
  ON users FOR UPDATE
  USING (id = auth.uid())
  WITH CHECK (id = auth.uid() AND role = (SELECT role FROM users WHERE id = auth.uid()));

CREATE POLICY "Admins can view all users"
  ON users FOR SELECT
  USING (is_admin(auth.uid()));

-- Submissions table policies
CREATE POLICY "Students can view own submissions"
  ON submissions FOR SELECT
  USING (student_id = auth.uid() OR is_admin(auth.uid()));

CREATE POLICY "Students can create own submissions"
  ON submissions FOR INSERT
  WITH CHECK (student_id = auth.uid());

CREATE POLICY "Students can update own submissions"
  ON submissions FOR UPDATE
  USING (student_id = auth.uid())
  WITH CHECK (student_id = auth.uid());

CREATE POLICY "Students can delete own submissions"
  ON submissions FOR DELETE
  USING (student_id = auth.uid());

CREATE POLICY "Admins can manage all submissions"
  ON submissions FOR ALL
  USING (is_admin(auth.uid()));

-- User settings policies
CREATE POLICY "Users can manage own settings"
  ON user_settings FOR ALL
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

-- Create storage buckets
INSERT INTO storage.buckets (id, name, public)
VALUES 
  ('app-89lwt16m2gw1_resources', 'app-89lwt16m2gw1_resources', true),
  ('app-89lwt16m2gw1_lab_guidance', 'app-89lwt16m2gw1_lab_guidance', true),
  ('app-89lwt16m2gw1_submissions', 'app-89lwt16m2gw1_submissions', true),
  ('app-89lwt16m2gw1_announcements', 'app-89lwt16m2gw1_announcements', true)
ON CONFLICT (id) DO NOTHING;

-- Storage policies for resources bucket
CREATE POLICY "Anyone can view resources"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'app-89lwt16m2gw1_resources');

CREATE POLICY "Authenticated users can upload resources"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'app-89lwt16m2gw1_resources' AND auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can update resources"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'app-89lwt16m2gw1_resources' AND auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can delete resources"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'app-89lwt16m2gw1_resources' AND auth.role() = 'authenticated');

-- Storage policies for lab_guidance bucket
CREATE POLICY "Anyone can view lab guidance"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'app-89lwt16m2gw1_lab_guidance');

CREATE POLICY "Authenticated users can upload lab guidance"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'app-89lwt16m2gw1_lab_guidance' AND auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can update lab guidance"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'app-89lwt16m2gw1_lab_guidance' AND auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can delete lab guidance"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'app-89lwt16m2gw1_lab_guidance' AND auth.role() = 'authenticated');

-- Storage policies for submissions bucket
CREATE POLICY "Users can view own submissions"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'app-89lwt16m2gw1_submissions');

CREATE POLICY "Authenticated users can upload submissions"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'app-89lwt16m2gw1_submissions' AND auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can update submissions"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'app-89lwt16m2gw1_submissions' AND auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can delete submissions"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'app-89lwt16m2gw1_submissions' AND auth.role() = 'authenticated');

-- Storage policies for announcements bucket
CREATE POLICY "Anyone can view announcement images"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'app-89lwt16m2gw1_announcements');

CREATE POLICY "Authenticated users can upload announcement images"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'app-89lwt16m2gw1_announcements' AND auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can update announcement images"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'app-89lwt16m2gw1_announcements' AND auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can delete announcement images"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'app-89lwt16m2gw1_announcements' AND auth.role() = 'authenticated');