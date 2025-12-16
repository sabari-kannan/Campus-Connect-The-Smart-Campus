import { storageService } from './storage';
import { firebaseStorageService } from './firebaseStorage';
import type { 
  College, 
  User, 
  Course, 
  Announcement, 
  Resource, 
  TimetableEntry, 
  Submission, 
  LabGuidance 
} from '@/types';

// Check if Firebase is configured
const isFirebaseConfigured = () => {
  const apiKey = import.meta.env.VITE_FIREBASE_API_KEY;
  return apiKey && apiKey !== 'demo-api-key' && apiKey.length > 10;
};

// Use Firebase if configured, otherwise use localStorage
const useFirebase = isFirebaseConfigured();

console.log(`🔥 Storage Mode: ${useFirebase ? 'Firebase (Real-time)' : 'localStorage (Offline)'}`);

class HybridStorageService {
  // Colleges
  async addCollege(college: College): Promise<void> {
    if (useFirebase) {
      await firebaseStorageService.addCollege(college);
    } else {
      storageService.addCollege(college);
    }
  }

  async getColleges(): Promise<College[]> {
    if (useFirebase) {
      return await firebaseStorageService.getColleges();
    } else {
      return storageService.getColleges();
    }
  }

  async getCollegeById(id: string): Promise<College | null> {
    if (useFirebase) {
      return await firebaseStorageService.getCollegeById(id);
    } else {
      return storageService.getCollegeById(id);
    }
  }

  async getCollegeByCode(code: string): Promise<College | null> {
    if (useFirebase) {
      return await firebaseStorageService.getCollegeByCode(code);
    } else {
      return storageService.getCollegeByCode(code);
    }
  }

  // Users
  async addUser(user: User): Promise<void> {
    if (useFirebase) {
      await firebaseStorageService.addUser(user);
    } else {
      storageService.addUser(user);
    }
  }

  async getUsers(): Promise<User[]> {
    if (useFirebase) {
      return await firebaseStorageService.getUsers();
    } else {
      return storageService.getUsers();
    }
  }

  async getUserById(id: string): Promise<User | null> {
    if (useFirebase) {
      return await firebaseStorageService.getUserById(id);
    } else {
      return storageService.getUserById(id);
    }
  }

  async getUsersByCollege(collegeId: string): Promise<User[]> {
    if (useFirebase) {
      return await firebaseStorageService.getUsersByCollege(collegeId);
    } else {
      return storageService.getUsers().filter(u => u.collegeId === collegeId);
    }
  }

  // Courses
  async addCourse(course: Course): Promise<void> {
    if (useFirebase) {
      await firebaseStorageService.addCourse(course);
    } else {
      storageService.addCourse(course);
    }
  }

  async getCourses(): Promise<Course[]> {
    if (useFirebase) {
      return await firebaseStorageService.getCourses();
    } else {
      return storageService.getCourses();
    }
  }

  async getCoursesByCollege(collegeId: string): Promise<Course[]> {
    if (useFirebase) {
      return await firebaseStorageService.getCoursesByCollege(collegeId);
    } else {
      return storageService.getCoursesByCollege(collegeId);
    }
  }

  // Announcements
  async addAnnouncement(announcement: Announcement): Promise<void> {
    if (useFirebase) {
      await firebaseStorageService.addAnnouncement(announcement);
    } else {
      storageService.addAnnouncement(announcement);
    }
  }

  async getAnnouncements(): Promise<Announcement[]> {
    if (useFirebase) {
      return await firebaseStorageService.getAnnouncements();
    } else {
      return storageService.getAnnouncements();
    }
  }

  async getAnnouncementsByCollege(collegeId: string): Promise<Announcement[]> {
    if (useFirebase) {
      return await firebaseStorageService.getAnnouncementsByCollege(collegeId);
    } else {
      return storageService.getAnnouncementsByCollege(collegeId);
    }
  }

  async deleteAnnouncement(id: string): Promise<void> {
    if (useFirebase) {
      await firebaseStorageService.deleteAnnouncement(id);
    } else {
      storageService.deleteAnnouncement(id);
    }
  }

  // Resources
  async addResource(resource: Resource): Promise<void> {
    if (useFirebase) {
      await firebaseStorageService.addResource(resource);
    } else {
      storageService.addResource(resource);
    }
  }

  async getResources(): Promise<Resource[]> {
    if (useFirebase) {
      return await firebaseStorageService.getResources();
    } else {
      return storageService.getResources();
    }
  }

  async getResourcesByCollege(collegeId: string): Promise<Resource[]> {
    if (useFirebase) {
      return await firebaseStorageService.getResourcesByCollege(collegeId);
    } else {
      return storageService.getResourcesByCollege(collegeId);
    }
  }

  async deleteResource(id: string): Promise<void> {
    if (useFirebase) {
      await firebaseStorageService.deleteResource(id);
    } else {
      storageService.deleteResource(id);
    }
  }

  // Timetable
  async addTimetableEntry(entry: TimetableEntry): Promise<void> {
    if (useFirebase) {
      await firebaseStorageService.addTimetableEntry(entry);
    } else {
      storageService.addTimetableEntry(entry);
    }
  }

  async getTimetables(): Promise<TimetableEntry[]> {
    if (useFirebase) {
      return await firebaseStorageService.getTimetables();
    } else {
      return storageService.getTimetables();
    }
  }

  async getTimetablesByCollege(collegeId: string): Promise<TimetableEntry[]> {
    if (useFirebase) {
      return await firebaseStorageService.getTimetablesByCollege(collegeId);
    } else {
      return storageService.getTimetablesByCollege(collegeId);
    }
  }

  async deleteTimetableEntry(id: string): Promise<void> {
    if (useFirebase) {
      await firebaseStorageService.deleteTimetableEntry(id);
    } else {
      storageService.deleteTimetableEntry(id);
    }
  }

  // Submissions
  async addSubmission(submission: Submission): Promise<void> {
    if (useFirebase) {
      await firebaseStorageService.addSubmission(submission);
    } else {
      storageService.addSubmission(submission);
    }
  }

  async getSubmissions(): Promise<Submission[]> {
    if (useFirebase) {
      return await firebaseStorageService.getSubmissions();
    } else {
      return storageService.getSubmissions();
    }
  }

  async getSubmissionsByStudent(studentId: string): Promise<Submission[]> {
    if (useFirebase) {
      return await firebaseStorageService.getSubmissionsByStudent(studentId);
    } else {
      return storageService.getSubmissions().filter(s => s.studentId === studentId);
    }
  }

  async deleteSubmission(id: string): Promise<void> {
    if (useFirebase) {
      await firebaseStorageService.deleteSubmission(id);
    } else {
      storageService.deleteSubmission(id);
    }
  }

  // Lab Guidance
  async addLabGuidance(guidance: LabGuidance): Promise<void> {
    if (useFirebase) {
      await firebaseStorageService.addLabGuidance(guidance);
    } else {
      storageService.addLabGuidance(guidance);
    }
  }

  async getLabGuidance(): Promise<LabGuidance[]> {
    if (useFirebase) {
      return await firebaseStorageService.getLabGuidance();
    } else {
      return storageService.getLabGuidance();
    }
  }

  async getLabGuidanceByCollege(collegeId: string): Promise<LabGuidance[]> {
    if (useFirebase) {
      return await firebaseStorageService.getLabGuidanceByCollege(collegeId);
    } else {
      return storageService.getLabGuidance().filter(g => g.collegeId === collegeId);
    }
  }

  async deleteLabGuidance(id: string): Promise<void> {
    if (useFirebase) {
      await firebaseStorageService.deleteLabGuidance(id);
    } else {
      storageService.deleteLabGuidance(id);
    }
  }

  // Current User
  setCurrentUser(user: User | null): void {
    if (useFirebase) {
      firebaseStorageService.setCurrentUser(user);
    } else {
      storageService.setCurrentUser(user);
    }
  }

  getCurrentUser(): User | null {
    if (useFirebase) {
      return firebaseStorageService.getCurrentUser();
    } else {
      return storageService.getCurrentUser();
    }
  }

  // Real-time listeners (only available with Firebase)
  onAnnouncementsChange(callback: (announcements: Announcement[]) => void, collegeId?: string) {
    if (useFirebase) {
      return firebaseStorageService.onAnnouncementsChange(callback, collegeId);
    }
    return () => {}; // No-op for localStorage
  }

  onResourcesChange(callback: (resources: Resource[]) => void, collegeId?: string) {
    if (useFirebase) {
      return firebaseStorageService.onResourcesChange(callback, collegeId);
    }
    return () => {};
  }

  onTimetableChange(callback: (entries: TimetableEntry[]) => void, collegeId?: string) {
    if (useFirebase) {
      return firebaseStorageService.onTimetableChange(callback, collegeId);
    }
    return () => {};
  }

  onSubmissionsChange(callback: (submissions: Submission[]) => void, studentId?: string) {
    if (useFirebase) {
      return firebaseStorageService.onSubmissionsChange(callback, studentId);
    }
    return () => {};
  }

  // Utility
  isUsingFirebase(): boolean {
    return useFirebase;
  }

  getStorageMode(): string {
    return useFirebase ? 'Firebase (Real-time)' : 'localStorage (Offline)';
  }
}

export const hybridStorageService = new HybridStorageService();
