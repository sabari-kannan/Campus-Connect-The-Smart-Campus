import { supabase } from './supabase';
import type {
  User,
  College,
  Course,
  Announcement,
  Resource,
  TimetableEntry,
  LabGuidance,
  Submission,
  UserSettings,
} from '@/types';

// Helper function to convert snake_case to camelCase
const toCamelCase = (obj: any): any => {
  if (Array.isArray(obj)) {
    return obj.map(toCamelCase);
  }
  if (obj !== null && typeof obj === 'object') {
    return Object.keys(obj).reduce((acc, key) => {
      const camelKey = key.replace(/_([a-z])/g, (g) => g[1].toUpperCase());
      acc[camelKey] = toCamelCase(obj[key]);
      return acc;
    }, {} as any);
  }
  return obj;
};

// Helper function to convert camelCase to snake_case
const toSnakeCase = (obj: any): any => {
  if (Array.isArray(obj)) {
    return obj.map(toSnakeCase);
  }
  if (obj !== null && typeof obj === 'object') {
    return Object.keys(obj).reduce((acc, key) => {
      const snakeKey = key.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);
      acc[snakeKey] = toSnakeCase(obj[key]);
      return acc;
    }, {} as any);
  }
  return obj;
};

// ============================================================================
// COLLEGES
// ============================================================================

export const getCollegeByCode = async (code: string): Promise<College | null> => {
  const { data, error } = await supabase
    .from('colleges')
    .select('*')
    .eq('code', code)
    .maybeSingle();

  if (error) throw error;
  return data ? toCamelCase(data) : null;
};

export const getCollegeById = async (id: string): Promise<College | null> => {
  const { data, error } = await supabase
    .from('colleges')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) throw error;
  return data ? toCamelCase(data) : null;
};

export const createCollege = async (college: Omit<College, 'id' | 'createdAt'>): Promise<College> => {
  const { data, error } = await supabase
    .from('colleges')
    .insert(toSnakeCase(college))
    .select()
    .single();

  if (error) {
    console.error('Supabase error creating college:', error);
    throw new Error(error.message || 'Failed to create college');
  }
  if (!data) {
    throw new Error('No data returned from college creation');
  }
  return toCamelCase(data);
};

export const updateCollege = async (id: string, updates: Partial<College>): Promise<College> => {
  const { data, error } = await supabase
    .from('colleges')
    .update(toSnakeCase(updates))
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return toCamelCase(data);
};

// ============================================================================
// USERS
// ============================================================================

export const getUserByEmail = async (email: string): Promise<User | null> => {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('email', email)
    .maybeSingle();

  if (error) throw error;
  return data ? toCamelCase(data) : null;
};

export const getUserById = async (id: string): Promise<User | null> => {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) throw error;
  return data ? toCamelCase(data) : null;
};

export const getUsersByCollege = async (collegeId: string): Promise<User[]> => {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('college_id', collegeId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return Array.isArray(data) ? toCamelCase(data) : [];
};

export const createUser = async (user: Omit<User, 'id' | 'createdAt'>): Promise<User> => {
  const { data, error } = await supabase
    .from('users')
    .insert(toSnakeCase(user))
    .select()
    .single();

  if (error) {
    console.error('Supabase error creating user:', error);
    throw new Error(error.message || 'Failed to create user');
  }
  if (!data) {
    throw new Error('No data returned from user creation');
  }
  return toCamelCase(data);
};

export const updateUser = async (id: string, updates: Partial<User>): Promise<User> => {
  const { data, error } = await supabase
    .from('users')
    .update(toSnakeCase(updates))
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return toCamelCase(data);
};

// ============================================================================
// COURSES
// ============================================================================

export const getCoursesByCollege = async (collegeId: string): Promise<Course[]> => {
  const { data, error } = await supabase
    .from('courses')
    .select('*')
    .eq('college_id', collegeId)
    .order('name', { ascending: true });

  if (error) throw error;
  return Array.isArray(data) ? toCamelCase(data) : [];
};

export const createCourse = async (course: Omit<Course, 'id' | 'createdAt'>): Promise<Course> => {
  const { data, error } = await supabase
    .from('courses')
    .insert(toSnakeCase(course))
    .select()
    .single();

  if (error) throw error;
  return toCamelCase(data);
};

export const deleteCourse = async (id: string): Promise<void> => {
  const { error } = await supabase.from('courses').delete().eq('id', id);
  if (error) throw error;
};

// ============================================================================
// ANNOUNCEMENTS
// ============================================================================

export const getAnnouncementsByCollege = async (collegeId: string): Promise<Announcement[]> => {
  const { data, error } = await supabase
    .from('announcements')
    .select('*')
    .eq('college_id', collegeId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return Array.isArray(data) ? toCamelCase(data) : [];
};

export const createAnnouncement = async (
  announcement: Omit<Announcement, 'id' | 'createdAt'>
): Promise<Announcement> => {
  const { data, error } = await supabase
    .from('announcements')
    .insert(toSnakeCase(announcement))
    .select()
    .single();

  if (error) throw error;
  return toCamelCase(data);
};

export const updateAnnouncement = async (
  id: string,
  updates: Partial<Announcement>
): Promise<Announcement> => {
  const { data, error } = await supabase
    .from('announcements')
    .update(toSnakeCase(updates))
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return toCamelCase(data);
};

export const deleteAnnouncement = async (id: string): Promise<void> => {
  const { error } = await supabase.from('announcements').delete().eq('id', id);
  if (error) throw error;
};

// ============================================================================
// RESOURCES
// ============================================================================

export const getResourcesByCollege = async (collegeId: string): Promise<Resource[]> => {
  const { data, error } = await supabase
    .from('resources')
    .select('*')
    .eq('college_id', collegeId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return Array.isArray(data) ? toCamelCase(data) : [];
};

export const createResource = async (resource: Omit<Resource, 'id' | 'createdAt'>): Promise<Resource> => {
  const { data, error } = await supabase
    .from('resources')
    .insert(toSnakeCase(resource))
    .select()
    .single();

  if (error) throw error;
  return toCamelCase(data);
};

export const deleteResource = async (id: string): Promise<void> => {
  const { error } = await supabase.from('resources').delete().eq('id', id);
  if (error) throw error;
};

// ============================================================================
// TIMETABLES
// ============================================================================

export const getTimetablesByCollege = async (collegeId: string): Promise<TimetableEntry[]> => {
  const { data, error } = await supabase
    .from('timetables')
    .select('*')
    .eq('college_id', collegeId)
    .order('day', { ascending: true });

  if (error) throw error;
  return Array.isArray(data) ? toCamelCase(data) : [];
};

export const getTimetablesByCourseAndYear = async (
  collegeId: string,
  course: string,
  year: string
): Promise<TimetableEntry[]> => {
  const { data, error } = await supabase
    .from('timetables')
    .select('*')
    .eq('college_id', collegeId)
    .eq('course', course)
    .eq('year', year)
    .order('day', { ascending: true });

  if (error) throw error;
  return Array.isArray(data) ? toCamelCase(data) : [];
};

export const createTimetableEntry = async (
  entry: Omit<TimetableEntry, 'id' | 'createdAt'>
): Promise<TimetableEntry> => {
  const { data, error } = await supabase
    .from('timetables')
    .insert(toSnakeCase(entry))
    .select()
    .single();

  if (error) throw error;
  return toCamelCase(data);
};

export const updateTimetableEntry = async (
  id: string,
  updates: Partial<TimetableEntry>
): Promise<TimetableEntry> => {
  const { data, error } = await supabase
    .from('timetables')
    .update(toSnakeCase(updates))
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return toCamelCase(data);
};

export const deleteTimetableEntry = async (id: string): Promise<void> => {
  const { error } = await supabase.from('timetables').delete().eq('id', id);
  if (error) throw error;
};

// ============================================================================
// LAB GUIDANCE
// ============================================================================

export const getLabGuidanceByCollege = async (collegeId: string): Promise<LabGuidance[]> => {
  const { data, error } = await supabase
    .from('lab_guidance')
    .select('*')
    .eq('college_id', collegeId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return Array.isArray(data) ? toCamelCase(data) : [];
};

export const createLabGuidance = async (
  guidance: Omit<LabGuidance, 'id' | 'createdAt'>
): Promise<LabGuidance> => {
  const { data, error } = await supabase
    .from('lab_guidance')
    .insert(toSnakeCase(guidance))
    .select()
    .single();

  if (error) throw error;
  return toCamelCase(data);
};

export const deleteLabGuidance = async (id: string): Promise<void> => {
  const { error } = await supabase.from('lab_guidance').delete().eq('id', id);
  if (error) throw error;
};

// ============================================================================
// SUBMISSIONS
// ============================================================================

export const getSubmissionsByStudent = async (studentId: string): Promise<Submission[]> => {
  const { data, error } = await supabase
    .from('submissions')
    .select('*')
    .eq('student_id', studentId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return Array.isArray(data) ? toCamelCase(data) : [];
};

export const getSubmissionsByCollege = async (collegeId: string): Promise<Submission[]> => {
  const { data, error } = await supabase
    .from('submissions')
    .select('*')
    .eq('college_id', collegeId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return Array.isArray(data) ? toCamelCase(data) : [];
};

export const createSubmission = async (
  submission: Omit<Submission, 'id' | 'createdAt'>
): Promise<Submission> => {
  const { data, error } = await supabase
    .from('submissions')
    .insert(toSnakeCase(submission))
    .select()
    .single();

  if (error) throw error;
  return toCamelCase(data);
};

export const deleteSubmission = async (id: string): Promise<void> => {
  const { error } = await supabase.from('submissions').delete().eq('id', id);
  if (error) throw error;
};

// ============================================================================
// USER SETTINGS
// ============================================================================

export const getUserSettings = async (userId: string): Promise<UserSettings | null> => {
  const { data, error } = await supabase
    .from('user_settings')
    .select('*')
    .eq('user_id', userId)
    .maybeSingle();

  if (error) throw error;
  return data ? toCamelCase(data) : null;
};

export const upsertUserSettings = async (settings: UserSettings): Promise<UserSettings> => {
  const { data, error } = await supabase
    .from('user_settings')
    .upsert(toSnakeCase(settings))
    .select()
    .single();

  if (error) throw error;
  return toCamelCase(data);
};

// ============================================================================
// STORAGE
// ============================================================================

export const uploadFile = async (
  bucket: string,
  path: string,
  file: File
): Promise<string> => {
  const { data, error } = await supabase.storage.from(bucket).upload(path, file, {
    upsert: true,
  });

  if (error) throw error;

  const { data: urlData } = supabase.storage.from(bucket).getPublicUrl(data.path);
  return urlData.publicUrl;
};

export const deleteFile = async (bucket: string, path: string): Promise<void> => {
  const { error } = await supabase.storage.from(bucket).remove([path]);
  if (error) throw error;
};

export const getFileUrl = (bucket: string, path: string): string => {
  const { data } = supabase.storage.from(bucket).getPublicUrl(path);
  return data.publicUrl;
};
