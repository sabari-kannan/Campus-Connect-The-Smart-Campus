import { 
  collection, 
  doc, 
  setDoc, 
  getDoc, 
  getDocs, 
  deleteDoc, 
  query, 
  where,
  onSnapshot,
  Timestamp,
  type Unsubscribe
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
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

class FirebaseStorageService {
  private listeners: Map<string, Unsubscribe> = new Map();

  // Helper to convert Firestore timestamp to ISO string
  private convertTimestamp(data: any) {
    if (data.createdAt && typeof data.createdAt !== 'string') {
      data.createdAt = data.createdAt.toDate().toISOString();
    }
    return data;
  }

  // Colleges
  async addCollege(college: College): Promise<void> {
    await setDoc(doc(db, 'colleges', college.id), {
      ...college,
      createdAt: Timestamp.now()
    });
  }

  async getColleges(): Promise<College[]> {
    const snapshot = await getDocs(collection(db, 'colleges'));
    return snapshot.docs.map(doc => this.convertTimestamp({ id: doc.id, ...doc.data() })) as College[];
  }

  async getCollegeById(id: string): Promise<College | null> {
    const docRef = doc(db, 'colleges', id);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? this.convertTimestamp({ id: docSnap.id, ...docSnap.data() }) as College : null;
  }

  async getCollegeByCode(code: string): Promise<College | null> {
    const q = query(collection(db, 'colleges'), where('code', '==', code));
    const snapshot = await getDocs(q);
    return snapshot.empty ? null : this.convertTimestamp({ id: snapshot.docs[0].id, ...snapshot.docs[0].data() }) as College;
  }

  // Real-time listener for colleges
  onCollegesChange(callback: (colleges: College[]) => void): Unsubscribe {
    const unsubscribe = onSnapshot(collection(db, 'colleges'), (snapshot) => {
      const colleges = snapshot.docs.map(doc => this.convertTimestamp({ id: doc.id, ...doc.data() })) as College[];
      callback(colleges);
    });
    this.listeners.set('colleges', unsubscribe);
    return unsubscribe;
  }

  // Users
  async addUser(user: User): Promise<void> {
    await setDoc(doc(db, 'users', user.id), {
      ...user,
      createdAt: Timestamp.now()
    });
  }

  async getUsers(): Promise<User[]> {
    const snapshot = await getDocs(collection(db, 'users'));
    return snapshot.docs.map(doc => this.convertTimestamp({ id: doc.id, ...doc.data() })) as User[];
  }

  async getUserById(id: string): Promise<User | null> {
    const docRef = doc(db, 'users', id);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? this.convertTimestamp({ id: docSnap.id, ...docSnap.data() }) as User : null;
  }

  async getUsersByCollege(collegeId: string): Promise<User[]> {
    const q = query(collection(db, 'users'), where('collegeId', '==', collegeId));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => this.convertTimestamp({ id: doc.id, ...doc.data() })) as User[];
  }

  // Real-time listener for users
  onUsersChange(callback: (users: User[]) => void, collegeId?: string): Unsubscribe {
    const q = collegeId 
      ? query(collection(db, 'users'), where('collegeId', '==', collegeId))
      : collection(db, 'users');
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const users = snapshot.docs.map(doc => this.convertTimestamp({ id: doc.id, ...doc.data() })) as User[];
      callback(users);
    });
    this.listeners.set(`users-${collegeId || 'all'}`, unsubscribe);
    return unsubscribe;
  }

  // Courses
  async addCourse(course: Course): Promise<void> {
    await setDoc(doc(db, 'courses', course.id), {
      ...course,
      createdAt: Timestamp.now()
    });
  }

  async getCourses(): Promise<Course[]> {
    const snapshot = await getDocs(collection(db, 'courses'));
    return snapshot.docs.map(doc => this.convertTimestamp({ id: doc.id, ...doc.data() })) as Course[];
  }

  async getCoursesByCollege(collegeId: string): Promise<Course[]> {
    const q = query(collection(db, 'courses'), where('collegeId', '==', collegeId));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => this.convertTimestamp({ id: doc.id, ...doc.data() })) as Course[];
  }

  // Real-time listener for courses
  onCoursesChange(callback: (courses: Course[]) => void, collegeId?: string): Unsubscribe {
    const q = collegeId 
      ? query(collection(db, 'courses'), where('collegeId', '==', collegeId))
      : collection(db, 'courses');
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const courses = snapshot.docs.map(doc => this.convertTimestamp({ id: doc.id, ...doc.data() })) as Course[];
      callback(courses);
    });
    this.listeners.set(`courses-${collegeId || 'all'}`, unsubscribe);
    return unsubscribe;
  }

  // Announcements
  async addAnnouncement(announcement: Announcement): Promise<void> {
    await setDoc(doc(db, 'announcements', announcement.id), {
      ...announcement,
      createdAt: Timestamp.now()
    });
  }

  async getAnnouncements(): Promise<Announcement[]> {
    const snapshot = await getDocs(collection(db, 'announcements'));
    return snapshot.docs.map(doc => this.convertTimestamp({ id: doc.id, ...doc.data() })) as Announcement[];
  }

  async getAnnouncementsByCollege(collegeId: string): Promise<Announcement[]> {
    const q = query(collection(db, 'announcements'), where('collegeId', '==', collegeId));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => this.convertTimestamp({ id: doc.id, ...doc.data() })) as Announcement[];
  }

  async deleteAnnouncement(id: string): Promise<void> {
    await deleteDoc(doc(db, 'announcements', id));
  }

  // Real-time listener for announcements
  onAnnouncementsChange(callback: (announcements: Announcement[]) => void, collegeId?: string): Unsubscribe {
    const q = collegeId 
      ? query(collection(db, 'announcements'), where('collegeId', '==', collegeId))
      : collection(db, 'announcements');
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const announcements = snapshot.docs.map(doc => this.convertTimestamp({ id: doc.id, ...doc.data() })) as Announcement[];
      callback(announcements);
    });
    this.listeners.set(`announcements-${collegeId || 'all'}`, unsubscribe);
    return unsubscribe;
  }

  // Resources
  async addResource(resource: Resource): Promise<void> {
    await setDoc(doc(db, 'resources', resource.id), {
      ...resource,
      createdAt: Timestamp.now()
    });
  }

  async getResources(): Promise<Resource[]> {
    const snapshot = await getDocs(collection(db, 'resources'));
    return snapshot.docs.map(doc => this.convertTimestamp({ id: doc.id, ...doc.data() })) as Resource[];
  }

  async getResourcesByCollege(collegeId: string): Promise<Resource[]> {
    const q = query(collection(db, 'resources'), where('collegeId', '==', collegeId));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => this.convertTimestamp({ id: doc.id, ...doc.data() })) as Resource[];
  }

  async deleteResource(id: string): Promise<void> {
    await deleteDoc(doc(db, 'resources', id));
  }

  // Real-time listener for resources
  onResourcesChange(callback: (resources: Resource[]) => void, collegeId?: string): Unsubscribe {
    const q = collegeId 
      ? query(collection(db, 'resources'), where('collegeId', '==', collegeId))
      : collection(db, 'resources');
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const resources = snapshot.docs.map(doc => this.convertTimestamp({ id: doc.id, ...doc.data() })) as Resource[];
      callback(resources);
    });
    this.listeners.set(`resources-${collegeId || 'all'}`, unsubscribe);
    return unsubscribe;
  }

  // Timetable
  async addTimetableEntry(entry: TimetableEntry): Promise<void> {
    await setDoc(doc(db, 'timetable', entry.id), {
      ...entry,
      createdAt: Timestamp.now()
    });
  }

  async getTimetables(): Promise<TimetableEntry[]> {
    const snapshot = await getDocs(collection(db, 'timetable'));
    return snapshot.docs.map(doc => this.convertTimestamp({ id: doc.id, ...doc.data() })) as TimetableEntry[];
  }

  async getTimetablesByCollege(collegeId: string): Promise<TimetableEntry[]> {
    const q = query(collection(db, 'timetable'), where('collegeId', '==', collegeId));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => this.convertTimestamp({ id: doc.id, ...doc.data() })) as TimetableEntry[];
  }

  async deleteTimetableEntry(id: string): Promise<void> {
    await deleteDoc(doc(db, 'timetable', id));
  }

  // Real-time listener for timetable
  onTimetableChange(callback: (entries: TimetableEntry[]) => void, collegeId?: string): Unsubscribe {
    const q = collegeId 
      ? query(collection(db, 'timetable'), where('collegeId', '==', collegeId))
      : collection(db, 'timetable');
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const entries = snapshot.docs.map(doc => this.convertTimestamp({ id: doc.id, ...doc.data() })) as TimetableEntry[];
      callback(entries);
    });
    this.listeners.set(`timetable-${collegeId || 'all'}`, unsubscribe);
    return unsubscribe;
  }

  // Submissions
  async addSubmission(submission: Submission): Promise<void> {
    await setDoc(doc(db, 'submissions', submission.id), {
      ...submission,
      createdAt: Timestamp.now()
    });
  }

  async getSubmissions(): Promise<Submission[]> {
    const snapshot = await getDocs(collection(db, 'submissions'));
    return snapshot.docs.map(doc => this.convertTimestamp({ id: doc.id, ...doc.data() })) as Submission[];
  }

  async getSubmissionsByStudent(studentId: string): Promise<Submission[]> {
    const q = query(collection(db, 'submissions'), where('studentId', '==', studentId));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => this.convertTimestamp({ id: doc.id, ...doc.data() })) as Submission[];
  }

  async deleteSubmission(id: string): Promise<void> {
    await deleteDoc(doc(db, 'submissions', id));
  }

  // Real-time listener for submissions
  onSubmissionsChange(callback: (submissions: Submission[]) => void, studentId?: string): Unsubscribe {
    const q = studentId 
      ? query(collection(db, 'submissions'), where('studentId', '==', studentId))
      : collection(db, 'submissions');
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const submissions = snapshot.docs.map(doc => this.convertTimestamp({ id: doc.id, ...doc.data() })) as Submission[];
      callback(submissions);
    });
    this.listeners.set(`submissions-${studentId || 'all'}`, unsubscribe);
    return unsubscribe;
  }

  // Lab Guidance
  async addLabGuidance(guidance: LabGuidance): Promise<void> {
    await setDoc(doc(db, 'labGuidance', guidance.id), {
      ...guidance,
      createdAt: Timestamp.now()
    });
  }

  async getLabGuidance(): Promise<LabGuidance[]> {
    const snapshot = await getDocs(collection(db, 'labGuidance'));
    return snapshot.docs.map(doc => this.convertTimestamp({ id: doc.id, ...doc.data() })) as LabGuidance[];
  }

  async getLabGuidanceByCollege(collegeId: string): Promise<LabGuidance[]> {
    const q = query(collection(db, 'labGuidance'), where('collegeId', '==', collegeId));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => this.convertTimestamp({ id: doc.id, ...doc.data() })) as LabGuidance[];
  }

  async deleteLabGuidance(id: string): Promise<void> {
    await deleteDoc(doc(db, 'labGuidance', id));
  }

  // Real-time listener for lab guidance
  onLabGuidanceChange(callback: (guidance: LabGuidance[]) => void, collegeId?: string): Unsubscribe {
    const q = collegeId 
      ? query(collection(db, 'labGuidance'), where('collegeId', '==', collegeId))
      : collection(db, 'labGuidance');
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const guidance = snapshot.docs.map(doc => this.convertTimestamp({ id: doc.id, ...doc.data() })) as LabGuidance[];
      callback(guidance);
    });
    this.listeners.set(`labGuidance-${collegeId || 'all'}`, unsubscribe);
    return unsubscribe;
  }

  // Current User (still use localStorage for session)
  setCurrentUser(user: User | null): void {
    if (user) {
      localStorage.setItem('currentUser', JSON.stringify(user));
    } else {
      localStorage.removeItem('currentUser');
    }
  }

  getCurrentUser(): User | null {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
  }

  // Cleanup all listeners
  unsubscribeAll(): void {
    this.listeners.forEach(unsubscribe => unsubscribe());
    this.listeners.clear();
  }
}

export const firebaseStorageService = new FirebaseStorageService();
