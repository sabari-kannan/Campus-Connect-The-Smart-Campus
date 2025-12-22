export interface Option {
  label: string;
  value: string;
  icon?: React.ComponentType<{ className?: string }>;
  withCount?: boolean;
}

export type UserRole = 'student' | 'admin';

export interface User {
  id: string;
  email: string;
  password: string;
  name: string;
  phone?: string;
  role: UserRole;
  collegeId: string;
  course?: string;
  year?: string;
  createdAt: string;
}

export interface College {
  id: string;
  name: string;
  code: string;
  adminPassword: string;
  createdAt: string;
}

export interface Course {
  id: string;
  name: string;
  collegeId: string;
  createdAt: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  imageUrl?: string;
  collegeId: string;
  createdBy: string;
  createdAt: string;
}

export interface Resource {
  id: string;
  title: string;
  description?: string;
  fileUrl: string;
  fileName: string;
  fileSize: number;
  course: string;
  year: string;
  category: 'course_material' | 'past_paper';
  collegeId: string;
  uploadedBy: string;
  createdAt: string;
}

export interface TimetableEntry {
  id: string;
  day: string;
  time: string;
  subject: string;
  course: string;
  year: string;
  location?: string;
  collegeId: string;
  createdAt: string;
}

export interface Submission {
  id: string;
  title: string;
  description?: string;
  fileUrl: string;
  fileName: string;
  fileSize: number;
  studentId: string;
  collegeId: string;
  createdAt: string;
}

export interface LabGuidance {
  id: string;
  title: string;
  description?: string;
  fileUrl: string;
  fileName: string;
  course: string;
  labSession: string;
  collegeId: string;
  uploadedBy: string;
  createdAt: string;
}

export interface UserSettings {
  userId: string;
  emailNotifications: boolean;
  announcementNotifications: boolean;
  submissionNotifications: boolean;
  updatedAt: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  date: string;
  collegeId: string;
  createdAt: string;
}

export interface QuizAttempt {
  id: string;
  questionId: string;
  studentId: string;
  selectedAnswer: number;
  isCorrect: boolean;
  attemptedAt: string;
}
