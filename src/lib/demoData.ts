import { storageService } from '@/services/storage';
import type { User, College, Course, Announcement, TimetableEntry } from '@/types';

export function initializeDemoData() {
  // Check if data already exists
  const existingColleges = storageService.getColleges();
  if (existingColleges.length > 0) {
    console.log('Demo data already exists. Skipping initialization.');
    return false;
  }

  // Create demo college with code BRU06
  const college: College = {
    id: 'college-demo-1',
    name: 'Brunel University',
    code: 'BRU06',
    adminPassword: 'admin123',
    createdAt: new Date().toISOString(),
  };
  storageService.addCollege(college);

  // Create admin user
  const admin: User = {
    id: 'user-admin-1',
    email: 'admin@brunel.edu',
    name: 'Admin User',
    role: 'admin',
    collegeId: college.id,
    createdAt: new Date().toISOString(),
  };
  storageService.addUser(admin);

  // Create sample courses - Common Bachelor Degrees
  const courses: Course[] = [
    {
      id: 'course-1',
      name: 'Computer Science',
      code: 'CS',
      collegeId: college.id,
      createdAt: new Date().toISOString(),
    },
    {
      id: 'course-2',
      name: 'Software Engineering',
      code: 'SE',
      collegeId: college.id,
      createdAt: new Date().toISOString(),
    },
    {
      id: 'course-3',
      name: 'Information Technology',
      code: 'IT',
      collegeId: college.id,
      createdAt: new Date().toISOString(),
    },
    {
      id: 'course-4',
      name: 'Data Science',
      code: 'DS',
      collegeId: college.id,
      createdAt: new Date().toISOString(),
    },
    {
      id: 'course-5',
      name: 'Artificial Intelligence',
      code: 'AI',
      collegeId: college.id,
      createdAt: new Date().toISOString(),
    },
    {
      id: 'course-6',
      name: 'Cyber Security',
      code: 'CYB',
      collegeId: college.id,
      createdAt: new Date().toISOString(),
    },
    {
      id: 'course-7',
      name: 'Business Administration',
      code: 'BA',
      collegeId: college.id,
      createdAt: new Date().toISOString(),
    },
    {
      id: 'course-8',
      name: 'Mechanical Engineering',
      code: 'ME',
      collegeId: college.id,
      createdAt: new Date().toISOString(),
    },
    {
      id: 'course-9',
      name: 'Electrical Engineering',
      code: 'EE',
      collegeId: college.id,
      createdAt: new Date().toISOString(),
    },
    {
      id: 'course-10',
      name: 'Civil Engineering',
      code: 'CE',
      collegeId: college.id,
      createdAt: new Date().toISOString(),
    },
    {
      id: 'course-11',
      name: 'Electronics and Communication',
      code: 'ECE',
      collegeId: college.id,
      createdAt: new Date().toISOString(),
    },
    {
      id: 'course-12',
      name: 'Biotechnology',
      code: 'BT',
      collegeId: college.id,
      createdAt: new Date().toISOString(),
    },
    {
      id: 'course-13',
      name: 'Mathematics',
      code: 'MATH',
      collegeId: college.id,
      createdAt: new Date().toISOString(),
    },
    {
      id: 'course-14',
      name: 'Physics',
      code: 'PHY',
      collegeId: college.id,
      createdAt: new Date().toISOString(),
    },
    {
      id: 'course-15',
      name: 'Chemistry',
      code: 'CHEM',
      collegeId: college.id,
      createdAt: new Date().toISOString(),
    },
    {
      id: 'course-16',
      name: 'Economics',
      code: 'ECON',
      collegeId: college.id,
      createdAt: new Date().toISOString(),
    },
    {
      id: 'course-17',
      name: 'Psychology',
      code: 'PSY',
      collegeId: college.id,
      createdAt: new Date().toISOString(),
    },
    {
      id: 'course-18',
      name: 'English Literature',
      code: 'ENG',
      collegeId: college.id,
      createdAt: new Date().toISOString(),
    },
    {
      id: 'course-19',
      name: 'Nursing',
      code: 'NURS',
      collegeId: college.id,
      createdAt: new Date().toISOString(),
    },
    {
      id: 'course-20',
      name: 'Architecture',
      code: 'ARCH',
      collegeId: college.id,
      createdAt: new Date().toISOString(),
    },
  ];
  courses.forEach((course) => storageService.addCourse(course));

  // Create sample students
  const students: User[] = [
    {
      id: 'user-student-1',
      email: 'john.doe@student.brunel.edu',
      name: 'John Doe',
      role: 'student',
      collegeId: college.id,
      course: 'Computer Science',
      year: '2',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'user-student-2',
      email: 'jane.smith@student.brunel.edu',
      name: 'Jane Smith',
      role: 'student',
      collegeId: college.id,
      course: 'Software Engineering',
      year: '3',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'user-student-3',
      email: 'mike.johnson@student.brunel.edu',
      name: 'Mike Johnson',
      role: 'student',
      collegeId: college.id,
      course: 'Data Science',
      year: '1',
      createdAt: new Date().toISOString(),
    },
  ];
  students.forEach((student) => storageService.addUser(student));

  // Create sample announcements
  const announcements: Announcement[] = [
    {
      id: 'announcement-1',
      title: 'Welcome to CampusConnect!',
      content:
        'We are excited to launch CampusConnect, your new digital hub for all campus activities. Explore the features and stay connected!',
      collegeId: college.id,
      createdBy: admin.id,
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 'announcement-2',
      title: 'Mid-Term Examinations Schedule',
      content:
        'Mid-term examinations will be held from next week. Please check your timetable for specific dates and times. Good luck!',
      collegeId: college.id,
      createdBy: admin.id,
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 'announcement-3',
      title: 'New AI Tools Available',
      content:
        'Check out our new AI-powered tools including chat assistant, code generator, and daily programming quiz. Access them from the AI Tools menu!',
      collegeId: college.id,
      createdBy: admin.id,
      createdAt: new Date().toISOString(),
    },
  ];
  announcements.forEach((announcement) => storageService.addAnnouncement(announcement));

  // Create sample timetable entries for Computer Science Year 2
  const timetableEntries: TimetableEntry[] = [
    {
      id: 'timetable-1',
      day: 'Monday',
      period: '1',
      startTime: '09:00',
      endTime: '11:00',
      subject: 'Data Structures',
      courseId: courses[0].id,
      year: '2',
      location: 'Room 101',
      collegeId: college.id,
      createdAt: new Date().toISOString(),
    },
    {
      id: 'timetable-2',
      day: 'Monday',
      period: '3',
      startTime: '14:00',
      endTime: '16:00',
      subject: 'Database Systems',
      courseId: courses[0].id,
      year: '2',
      location: 'Lab 203',
      collegeId: college.id,
      createdAt: new Date().toISOString(),
    },
    {
      id: 'timetable-3',
      day: 'Tuesday',
      period: '2',
      startTime: '10:00',
      endTime: '12:00',
      subject: 'Web Development',
      courseId: courses[0].id,
      year: '2',
      location: 'Lab 105',
      collegeId: college.id,
      createdAt: new Date().toISOString(),
    },
    {
      id: 'timetable-4',
      day: 'Wednesday',
      period: '1',
      startTime: '09:00',
      endTime: '11:00',
      subject: 'Algorithms',
      courseId: courses[0].id,
      year: '2',
      location: 'Room 102',
      collegeId: college.id,
      createdAt: new Date().toISOString(),
    },
    {
      id: 'timetable-5',
      day: 'Thursday',
      period: '3',
      startTime: '13:00',
      endTime: '15:00',
      subject: 'Software Engineering',
      courseId: courses[0].id,
      year: '2',
      location: 'Room 201',
      collegeId: college.id,
      createdAt: new Date().toISOString(),
    },
    {
      id: 'timetable-6',
      day: 'Friday',
      period: '2',
      startTime: '11:00',
      endTime: '13:00',
      subject: 'Computer Networks',
      courseId: courses[0].id,
      year: '2',
      location: 'Lab 301',
      collegeId: college.id,
      createdAt: new Date().toISOString(),
    },
  ];
  timetableEntries.forEach((entry) => storageService.addTimetableEntry(entry));

  console.log('✅ Demo data initialized successfully!');
  console.log('📚 College Code: BRU06');
  console.log('👤 Admin Login: admin@brunel.edu / admin123');
  console.log('👨‍🎓 Student Login: john.doe@student.brunel.edu / student123');
  
  return true;
}

export function clearAllData() {
  localStorage.clear();
  console.log('🗑️ All data cleared!');
}

export function getDemoCredentials() {
  return {
    college: {
      name: 'Brunel University',
      code: 'BRU06',
    },
    admin: {
      email: 'admin@brunel.edu',
      password: 'admin123',
    },
    students: [
      {
        email: 'john.doe@student.brunel.edu',
        password: 'student123',
        name: 'John Doe',
        course: 'Computer Science',
        year: 2,
      },
      {
        email: 'jane.smith@student.brunel.edu',
        password: 'student123',
        name: 'Jane Smith',
        course: 'Software Engineering',
        year: 3,
      },
      {
        email: 'mike.johnson@student.brunel.edu',
        password: 'student123',
        name: 'Mike Johnson',
        course: 'Data Science',
        year: 1,
      },
    ],
  };
}
