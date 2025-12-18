import type {
  User,
  College,
  Course,
  Announcement,
  Resource,
  TimetableEntry,
  Submission,
  LabGuidance,
  QuizQuestion,
  QuizAttempt,
} from '@/types';

const STORAGE_KEYS = {
  USERS: 'campusconnect_users',
  COLLEGES: 'campusconnect_colleges',
  COURSES: 'campusconnect_courses',
  ANNOUNCEMENTS: 'campusconnect_announcements',
  RESOURCES: 'campusconnect_resources',
  TIMETABLES: 'campusconnect_timetables',
  SUBMISSIONS: 'campusconnect_submissions',
  LAB_GUIDANCE: 'campusconnect_lab_guidance',
  QUIZ_QUESTIONS: 'campusconnect_quiz_questions',
  QUIZ_ATTEMPTS: 'campusconnect_quiz_attempts',
  CURRENT_USER: 'campusconnect_current_user',
};

class StorageService {
  private getItem<T>(key: string): T[] {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  }

  private setItem<T>(key: string, data: T[]): void {
    localStorage.setItem(key, JSON.stringify(data));
  }

  getUsers(): User[] {
    return this.getItem<User>(STORAGE_KEYS.USERS);
  }

  setUsers(users: User[]): void {
    this.setItem(STORAGE_KEYS.USERS, users);
  }

  addUser(user: User): void {
    const users = this.getUsers();
    users.push(user);
    this.setUsers(users);
  }

  getUserById(userId: string): User | undefined {
    return this.getUsers().find((u) => u.id === userId);
  }

  getUserByEmail(email: string): User | undefined {
    return this.getUsers().find((u) => u.email === email);
  }

  getUsersByCollege(collegeId: string): User[] {
    return this.getUsers().filter((u) => u.collegeId === collegeId);
  }

  updateUser(user: User): void {
    const users = this.getUsers();
    const index = users.findIndex((u) => u.id === user.id);
    if (index !== -1) {
      users[index] = user;
      this.setUsers(users);
      
      const currentUser = this.getCurrentUser();
      if (currentUser && currentUser.id === user.id) {
        this.setCurrentUser(user);
      }
    }
  }

  getColleges(): College[] {
    return this.getItem<College>(STORAGE_KEYS.COLLEGES);
  }

  setColleges(colleges: College[]): void {
    this.setItem(STORAGE_KEYS.COLLEGES, colleges);
  }

  addCollege(college: College): void {
    const colleges = this.getColleges();
    colleges.push(college);
    this.setColleges(colleges);
  }

  getCollegeByCode(code: string): College | undefined {
    return this.getColleges().find((c) => c.code === code);
  }

  getCollegeById(id: string): College | undefined {
    return this.getColleges().find((c) => c.id === id);
  }

  updateCollege(college: College): void {
    const colleges = this.getColleges();
    const index = colleges.findIndex((c) => c.id === college.id);
    if (index !== -1) {
      colleges[index] = college;
      this.setColleges(colleges);
    }
  }

  getCourses(): Course[] {
    return this.getItem<Course>(STORAGE_KEYS.COURSES);
  }

  setCourses(courses: Course[]): void {
    this.setItem(STORAGE_KEYS.COURSES, courses);
  }

  addCourse(course: Course): void {
    const courses = this.getCourses();
    courses.push(course);
    this.setCourses(courses);
  }

  getCoursesByCollege(collegeId: string): Course[] {
    return this.getCourses().filter((c) => c.collegeId === collegeId);
  }

  deleteCourse(courseId: string): void {
    const courses = this.getCourses().filter((c) => c.id !== courseId);
    this.setCourses(courses);
  }

  getAnnouncements(): Announcement[] {
    return this.getItem<Announcement>(STORAGE_KEYS.ANNOUNCEMENTS);
  }

  setAnnouncements(announcements: Announcement[]): void {
    this.setItem(STORAGE_KEYS.ANNOUNCEMENTS, announcements);
  }

  addAnnouncement(announcement: Announcement): void {
    const announcements = this.getAnnouncements();
    announcements.unshift(announcement);
    this.setAnnouncements(announcements);
  }

  getAnnouncementsByCollege(collegeId: string): Announcement[] {
    return this.getAnnouncements().filter((a) => a.collegeId === collegeId);
  }

  deleteAnnouncement(announcementId: string): void {
    const announcements = this.getAnnouncements().filter((a) => a.id !== announcementId);
    this.setAnnouncements(announcements);
  }

  getResources(): Resource[] {
    return this.getItem<Resource>(STORAGE_KEYS.RESOURCES);
  }

  setResources(resources: Resource[]): void {
    this.setItem(STORAGE_KEYS.RESOURCES, resources);
  }

  addResource(resource: Resource): void {
    const resources = this.getResources();
    resources.push(resource);
    this.setResources(resources);
  }

  getResourcesByCollege(collegeId: string): Resource[] {
    return this.getResources().filter((r) => r.collegeId === collegeId);
  }

  deleteResource(resourceId: string): void {
    const resources = this.getResources().filter((r) => r.id !== resourceId);
    this.setResources(resources);
  }

  getTimetables(): TimetableEntry[] {
    return this.getItem<TimetableEntry>(STORAGE_KEYS.TIMETABLES);
  }

  setTimetables(timetables: TimetableEntry[]): void {
    this.setItem(STORAGE_KEYS.TIMETABLES, timetables);
  }

  addTimetableEntry(entry: TimetableEntry): void {
    const timetables = this.getTimetables();
    timetables.push(entry);
    this.setTimetables(timetables);
  }

  getTimetablesByCollege(collegeId: string): TimetableEntry[] {
    return this.getTimetables().filter((t) => t.collegeId === collegeId);
  }

  deleteTimetableEntry(entryId: string): void {
    const timetables = this.getTimetables().filter((t) => t.id !== entryId);
    this.setTimetables(timetables);
  }

  getSubmissions(): Submission[] {
    return this.getItem<Submission>(STORAGE_KEYS.SUBMISSIONS);
  }

  setSubmissions(submissions: Submission[]): void {
    this.setItem(STORAGE_KEYS.SUBMISSIONS, submissions);
  }

  addSubmission(submission: Submission): void {
    const submissions = this.getSubmissions();
    submissions.push(submission);
    this.setSubmissions(submissions);
  }

  getSubmissionsByStudent(studentId: string): Submission[] {
    return this.getSubmissions().filter((s) => s.studentId === studentId);
  }

  getSubmissionsByCollege(collegeId: string): Submission[] {
    return this.getSubmissions().filter((s) => s.collegeId === collegeId);
  }

  deleteSubmission(submissionId: string): void {
    const submissions = this.getSubmissions().filter((s) => s.id !== submissionId);
    this.setSubmissions(submissions);
  }

  getLabGuidance(): LabGuidance[] {
    return this.getItem<LabGuidance>(STORAGE_KEYS.LAB_GUIDANCE);
  }

  setLabGuidance(labGuidance: LabGuidance[]): void {
    this.setItem(STORAGE_KEYS.LAB_GUIDANCE, labGuidance);
  }

  addLabGuidance(guidance: LabGuidance): void {
    const labGuidance = this.getLabGuidance();
    labGuidance.push(guidance);
    this.setLabGuidance(labGuidance);
  }

  getLabGuidanceByCollege(collegeId: string): LabGuidance[] {
    return this.getLabGuidance().filter((l) => l.collegeId === collegeId);
  }

  deleteLabGuidance(guidanceId: string): void {
    const labGuidance = this.getLabGuidance().filter((l) => l.id !== guidanceId);
    this.setLabGuidance(labGuidance);
  }

  getQuizQuestions(): QuizQuestion[] {
    return this.getItem<QuizQuestion>(STORAGE_KEYS.QUIZ_QUESTIONS);
  }

  setQuizQuestions(questions: QuizQuestion[]): void {
    this.setItem(STORAGE_KEYS.QUIZ_QUESTIONS, questions);
  }

  addQuizQuestion(question: QuizQuestion): void {
    const questions = this.getQuizQuestions();
    questions.push(question);
    this.setQuizQuestions(questions);
  }

  getQuizQuestionsByCollege(collegeId: string): QuizQuestion[] {
    return this.getQuizQuestions().filter((q) => q.collegeId === collegeId);
  }

  getQuizAttempts(): QuizAttempt[] {
    return this.getItem<QuizAttempt>(STORAGE_KEYS.QUIZ_ATTEMPTS);
  }

  setQuizAttempts(attempts: QuizAttempt[]): void {
    this.setItem(STORAGE_KEYS.QUIZ_ATTEMPTS, attempts);
  }

  addQuizAttempt(attempt: QuizAttempt): void {
    const attempts = this.getQuizAttempts();
    attempts.push(attempt);
    this.setQuizAttempts(attempts);
  }

  getQuizAttemptsByStudent(studentId: string): QuizAttempt[] {
    return this.getQuizAttempts().filter((a) => a.studentId === studentId);
  }

  getCurrentUser(): User | null {
    const data = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return data ? JSON.parse(data) : null;
  }

  setCurrentUser(user: User | null): void {
    if (user) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    }
  }

  clearAll(): void {
    Object.values(STORAGE_KEYS).forEach((key) => {
      localStorage.removeItem(key);
    });
  }
}

export const storageService = new StorageService();
