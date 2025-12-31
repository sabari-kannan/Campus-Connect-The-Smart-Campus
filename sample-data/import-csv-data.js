/**
 * CampusConnect CSV Data Import Script
 * 
 * This script imports sample data from CSV files into localStorage.
 * 
 * USAGE:
 * 1. Open your CampusConnect application in the browser
 * 2. Open Browser Developer Tools (F12)
 * 3. Go to the Console tab
 * 4. Copy and paste this entire script
 * 5. Press Enter to execute
 * 
 * WARNING: This will overwrite existing data in localStorage!
 */

// Sample data objects (converted from CSV)
const sampleData = {
  colleges: [
    {
      id: "1a2b3c4d-5e6f-7g8h-9i0j-1k2l3m4n5o6p",
      name: "Massachusetts Institute of Technology",
      code: "MIT2024",
      adminPassword: "Admin@MIT123",
      createdAt: "2024-01-15T08:00:00.000Z"
    },
    {
      id: "2b3c4d5e-6f7g-8h9i-0j1k-2l3m4n5o6p7q",
      name: "Stanford University",
      code: "STAN2024",
      adminPassword: "Admin@Stan456",
      createdAt: "2024-01-20T09:30:00.000Z"
    },
    {
      id: "3c4d5e6f-7g8h-9i0j-1k2l-3m4n5o6p7q8r",
      name: "Harvard University",
      code: "HARV2024",
      adminPassword: "Admin@Harv789",
      createdAt: "2024-02-01T10:00:00.000Z"
    }
  ],

  users: [
    {
      id: "a1b2c3d4-e5f6-g7h8-i9j0-k1l2m3n4o5p6",
      email: "admin@mit2024.edu",
      password: "Admin@MIT123",
      name: "MIT Administrator",
      role: "admin",
      collegeId: "1a2b3c4d-5e6f-7g8h-9i0j-1k2l3m4n5o6p",
      createdAt: "2024-01-15T08:00:00.000Z"
    },
    {
      id: "b2c3d4e5-f6g7-h8i9-j0k1-l2m3n4o5p6q7",
      email: "john.doe@mit.edu",
      password: "Student123",
      name: "John Doe",
      role: "student",
      collegeId: "1a2b3c4d-5e6f-7g8h-9i0j-1k2l3m4n5o6p",
      course: "Computer Science",
      year: "3",
      createdAt: "2024-01-16T10:30:00.000Z"
    },
    {
      id: "c3d4e5f6-g7h8-i9j0-k1l2-m3n4o5p6q7r8",
      email: "jane.smith@mit.edu",
      password: "Student456",
      name: "Jane Smith",
      role: "student",
      collegeId: "1a2b3c4d-5e6f-7g8h-9i0j-1k2l3m4n5o6p",
      course: "Electrical Engineering",
      year: "2",
      createdAt: "2024-01-17T11:00:00.000Z"
    },
    {
      id: "d4e5f6g7-h8i9-j0k1-l2m3-n4o5p6q7r8s9",
      email: "mike.johnson@mit.edu",
      password: "Student789",
      name: "Mike Johnson",
      role: "student",
      collegeId: "1a2b3c4d-5e6f-7g8h-9i0j-1k2l3m4n5o6p",
      course: "Mechanical Engineering",
      year: "4",
      createdAt: "2024-01-18T09:15:00.000Z"
    },
    {
      id: "e5f6g7h8-i9j0-k1l2-m3n4-o5p6q7r8s9t0",
      email: "admin@stan2024.edu",
      password: "Admin@Stan456",
      name: "Stanford Administrator",
      role: "admin",
      collegeId: "2b3c4d5e-6f7g-8h9i-0j1k-2l3m4n5o6p7q",
      createdAt: "2024-01-20T09:30:00.000Z"
    },
    {
      id: "f6g7h8i9-j0k1-l2m3-n4o5-p6q7r8s9t0u1",
      email: "sarah.williams@stanford.edu",
      password: "Student321",
      name: "Sarah Williams",
      role: "student",
      collegeId: "2b3c4d5e-6f7g-8h9i-0j1k-2l3m4n5o6p7q",
      course: "Data Science",
      year: "1",
      createdAt: "2024-01-21T14:00:00.000Z"
    },
    {
      id: "g7h8i9j0-k1l2-m3n4-o5p6-q7r8s9t0u1v2",
      email: "admin@harv2024.edu",
      password: "Admin@Harv789",
      name: "Harvard Administrator",
      role: "admin",
      collegeId: "3c4d5e6f-7g8h-9i0j-1k2l-3m4n5o6p7q8r",
      createdAt: "2024-02-01T10:00:00.000Z"
    },
    {
      id: "h8i9j0k1-l2m3-n4o5-p6q7-r8s9t0u1v2w3",
      email: "emily.brown@harvard.edu",
      password: "Student654",
      name: "Emily Brown",
      role: "student",
      collegeId: "3c4d5e6f-7g8h-9i0j-1k2l-3m4n5o6p7q8r",
      course: "Business Administration",
      year: "2",
      createdAt: "2024-02-02T13:30:00.000Z"
    }
  ],

  courses: [
    { id: "cs101-mit", name: "Computer Science", code: "CS101", collegeId: "1a2b3c4d-5e6f-7g8h-9i0j-1k2l3m4n5o6p", createdAt: "2024-01-15T08:30:00.000Z" },
    { id: "ee201-mit", name: "Electrical Engineering", code: "EE201", collegeId: "1a2b3c4d-5e6f-7g8h-9i0j-1k2l3m4n5o6p", createdAt: "2024-01-15T08:31:00.000Z" },
    { id: "me301-mit", name: "Mechanical Engineering", code: "ME301", collegeId: "1a2b3c4d-5e6f-7g8h-9i0j-1k2l3m4n5o6p", createdAt: "2024-01-15T08:32:00.000Z" },
    { id: "math101-mit", name: "Mathematics", code: "MATH101", collegeId: "1a2b3c4d-5e6f-7g8h-9i0j-1k2l3m4n5o6p", createdAt: "2024-01-15T08:33:00.000Z" },
    { id: "phys201-mit", name: "Physics", code: "PHYS201", collegeId: "1a2b3c4d-5e6f-7g8h-9i0j-1k2l3m4n5o6p", createdAt: "2024-01-15T08:34:00.000Z" },
    { id: "ds101-stan", name: "Data Science", code: "DS101", collegeId: "2b3c4d5e-6f7g-8h9i-0j1k-2l3m4n5o6p7q", createdAt: "2024-01-20T10:00:00.000Z" },
    { id: "ai201-stan", name: "Artificial Intelligence", code: "AI201", collegeId: "2b3c4d5e-6f7g-8h9i-0j1k-2l3m4n5o6p7q", createdAt: "2024-01-20T10:01:00.000Z" },
    { id: "ml301-stan", name: "Machine Learning", code: "ML301", collegeId: "2b3c4d5e-6f7g-8h9i-0j1k-2l3m4n5o6p7q", createdAt: "2024-01-20T10:02:00.000Z" },
    { id: "ba101-harv", name: "Business Administration", code: "BA101", collegeId: "3c4d5e6f-7g8h-9i0j-1k2l-3m4n5o6p7q8r", createdAt: "2024-02-01T10:30:00.000Z" },
    { id: "econ201-harv", name: "Economics", code: "ECON201", collegeId: "3c4d5e6f-7g8h-9i0j-1k2l-3m4n5o6p7q8r", createdAt: "2024-02-01T10:31:00.000Z" },
    { id: "fin301-harv", name: "Finance", code: "FIN301", collegeId: "3c4d5e6f-7g8h-9i0j-1k2l-3m4n5o6p7q8r", createdAt: "2024-02-01T10:32:00.000Z" }
  ],

  announcements: [
    {
      id: "ann-001",
      title: "Welcome to Spring Semester 2024",
      content: "Dear Students, Welcome to the Spring Semester 2024! We are excited to have you back on campus. Please review your course schedules and ensure all registration is complete. Classes begin on Monday, January 22nd. Best regards, Administration",
      imageUrl: "",
      collegeId: "1a2b3c4d-5e6f-7g8h-9i0j-1k2l3m4n5o6p",
      createdAt: "2024-01-15T09:00:00.000Z"
    },
    {
      id: "ann-002",
      title: "Library Hours Extended",
      content: "The campus library will now be open 24/7 during exam periods. Students can access study rooms and computer labs at any time. Please bring your student ID for after-hours access.",
      imageUrl: "",
      collegeId: "1a2b3c4d-5e6f-7g8h-9i0j-1k2l3m4n5o6p",
      createdAt: "2024-01-18T14:30:00.000Z"
    },
    {
      id: "ann-003",
      title: "Career Fair - February 15th",
      content: "Join us for the Annual Career Fair on February 15th from 10 AM to 4 PM in the Student Center. Over 100 companies will be recruiting for internships and full-time positions. Dress professionally and bring multiple copies of your resume.",
      imageUrl: "",
      collegeId: "1a2b3c4d-5e6f-7g8h-9i0j-1k2l3m4n5o6p",
      createdAt: "2024-01-25T11:00:00.000Z"
    },
    {
      id: "ann-004",
      title: "Campus WiFi Maintenance",
      content: "The campus WiFi network will undergo scheduled maintenance on Saturday, February 3rd from 2 AM to 6 AM. Internet services may be intermittent during this time. We apologize for any inconvenience.",
      imageUrl: "",
      collegeId: "1a2b3c4d-5e6f-7g8h-9i0j-1k2l3m4n5o6p",
      createdAt: "2024-02-01T16:00:00.000Z"
    },
    {
      id: "ann-005",
      title: "New Student Orientation",
      content: "Welcome new students! Orientation week begins on January 20th. Please check your email for your personalized schedule. We look forward to meeting you!",
      imageUrl: "",
      collegeId: "2b3c4d5e-6f7g-8h9i-0j1k-2l3m4n5o6p7q",
      createdAt: "2024-01-20T10:00:00.000Z"
    },
    {
      id: "ann-006",
      title: "Research Symposium",
      content: "The Annual Research Symposium will be held on March 1st. Students are invited to present their research projects. Submission deadline is February 15th.",
      imageUrl: "",
      collegeId: "2b3c4d5e-6f7g-8h9i-0j1k-2l3m4n5o6p7q",
      createdAt: "2024-01-28T13:00:00.000Z"
    },
    {
      id: "ann-007",
      title: "Spring Break Reminder",
      content: "Spring Break is scheduled for March 11-15. The campus will remain open, but administrative offices will have limited hours. Safe travels to those heading home!",
      imageUrl: "",
      collegeId: "3c4d5e6f-7g8h-9i0j-1k2l-3m4n5o6p7q8r",
      createdAt: "2024-02-01T11:00:00.000Z"
    }
  ],

  resources: [
    {
      id: "res-001",
      title: "Introduction to Algorithms - Lecture Notes",
      description: "Complete lecture notes covering sorting algorithms and data structures",
      course: "Computer Science",
      year: "1",
      type: "lecture-notes",
      fileUrl: "https://example.com/resources/algo-notes.pdf",
      fileSize: "2.5 MB",
      collegeId: "1a2b3c4d-5e6f-7g8h-9i0j-1k2l3m4n5o6p",
      uploadedBy: "a1b2c3d4-e5f6-g7h8-i9j0-k1l2m3n4o5p6",
      createdAt: "2024-01-16T10:00:00.000Z"
    },
    {
      id: "res-002",
      title: "Data Structures Final Exam 2023",
      description: "Past year question paper with solutions",
      course: "Computer Science",
      year: "2",
      type: "past-papers",
      fileUrl: "https://example.com/resources/ds-exam-2023.pdf",
      fileSize: "1.8 MB",
      collegeId: "1a2b3c4d-5e6f-7g8h-9i0j-1k2l3m4n5o6p",
      uploadedBy: "a1b2c3d4-e5f6-g7h8-i9j0-k1l2m3n4o5p6",
      createdAt: "2024-01-16T10:15:00.000Z"
    },
    {
      id: "res-003",
      title: "Circuit Analysis Lab Manual",
      description: "Comprehensive lab manual for EE201 course",
      course: "Electrical Engineering",
      year: "2",
      type: "lab-manual",
      fileUrl: "https://example.com/resources/circuit-lab.pdf",
      fileSize: "3.2 MB",
      collegeId: "1a2b3c4d-5e6f-7g8h-9i0j-1k2l3m4n5o6p",
      uploadedBy: "a1b2c3d4-e5f6-g7h8-i9j0-k1l2m3n4o5p6",
      createdAt: "2024-01-17T09:30:00.000Z"
    }
  ],

  timetables: [
    {
      id: "tt-001",
      course: "Computer Science",
      year: "1",
      day: "Monday",
      startTime: "09:00",
      endTime: "10:30",
      room: "Room 101",
      instructor: "Dr. Alan Turing",
      collegeId: "1a2b3c4d-5e6f-7g8h-9i0j-1k2l3m4n5o6p",
      createdAt: "2024-01-15T08:00:00.000Z"
    },
    {
      id: "tt-002",
      course: "Computer Science",
      year: "1",
      day: "Monday",
      startTime: "11:00",
      endTime: "12:30",
      room: "Lab 201",
      instructor: "Prof. Grace Hopper",
      collegeId: "1a2b3c4d-5e6f-7g8h-9i0j-1k2l3m4n5o6p",
      createdAt: "2024-01-15T08:00:00.000Z"
    },
    {
      id: "tt-003",
      course: "Computer Science",
      year: "1",
      day: "Wednesday",
      startTime: "09:00",
      endTime: "10:30",
      room: "Room 101",
      instructor: "Dr. Alan Turing",
      collegeId: "1a2b3c4d-5e6f-7g8h-9i0j-1k2l3m4n5o6p",
      createdAt: "2024-01-15T08:00:00.000Z"
    }
  ],

  labGuidance: [
    {
      id: "lab-001",
      title: "Python Basics Lab 1",
      description: "Introduction to Python syntax and basic operations",
      course: "Data Science",
      labNumber: "1",
      fileUrl: "https://example.com/labs/python-lab1.pdf",
      fileSize: "850 KB",
      collegeId: "2b3c4d5e-6f7g-8h9i-0j1k-2l3m4n5o6p7q",
      uploadedBy: "e5f6g7h8-i9j0-k1l2-m3n4-o5p6q7r8s9t0",
      createdAt: "2024-01-21T15:00:00.000Z"
    },
    {
      id: "lab-002",
      title: "Data Structures Lab 2",
      description: "Implementing linked lists and trees",
      course: "Computer Science",
      labNumber: "2",
      fileUrl: "https://example.com/labs/ds-lab2.pdf",
      fileSize: "1.2 MB",
      collegeId: "1a2b3c4d-5e6f-7g8h-9i0j-1k2l3m4n5o6p",
      uploadedBy: "a1b2c3d4-e5f6-g7h8-i9j0-k1l2m3n4o5p6",
      createdAt: "2024-01-17T11:00:00.000Z"
    }
  ],

  submissions: [
    {
      id: "sub-001",
      title: "Assignment 1 - Data Structures",
      description: "Implementation of binary search tree",
      fileUrl: "https://example.com/submissions/john-assignment1.pdf",
      fileSize: "450 KB",
      studentId: "b2c3d4e5-f6g7-h8i9-j0k1-l2m3n4o5p6q7",
      collegeId: "1a2b3c4d-5e6f-7g8h-9i0j-1k2l3m4n5o6p",
      createdAt: "2024-01-20T16:30:00.000Z"
    },
    {
      id: "sub-002",
      title: "Lab Report 2 - Circuit Analysis",
      description: "Complete analysis of RC circuits",
      fileUrl: "https://example.com/submissions/jane-lab2.pdf",
      fileSize: "680 KB",
      studentId: "c3d4e5f6-g7h8-i9j0-k1l2-m3n4o5p6q7r8",
      collegeId: "1a2b3c4d-5e6f-7g8h-9i0j-1k2l3m4n5o6p",
      createdAt: "2024-01-22T14:00:00.000Z"
    }
  ],

  quizQuestions: [
    {
      id: "quiz-001",
      question: "What is the time complexity of binary search in a sorted array?",
      options: ["O(n)", "O(log n)", "O(n log n)", "O(1)"],
      correctAnswer: "O(log n)",
      explanation: "Binary search divides the search space in half with each iteration, resulting in logarithmic time complexity.",
      difficulty: "medium",
      topic: "Algorithms",
      collegeId: "1a2b3c4d-5e6f-7g8h-9i0j-1k2l3m4n5o6p",
      createdAt: "2024-01-15T08:00:00.000Z"
    },
    {
      id: "quiz-002",
      question: "Which data structure uses LIFO (Last In First Out) principle?",
      options: ["Queue", "Stack", "Array", "Linked List"],
      correctAnswer: "Stack",
      explanation: "A stack follows the Last In First Out principle, where the last element added is the first one to be removed.",
      difficulty: "easy",
      topic: "Data Structures",
      collegeId: "1a2b3c4d-5e6f-7g8h-9i0j-1k2l3m4n5o6p",
      createdAt: "2024-01-16T08:00:00.000Z"
    }
  ],

  quizAttempts: [
    {
      id: "attempt-001",
      questionId: "quiz-001",
      studentId: "b2c3d4e5-f6g7-h8i9-j0k1-l2m3n4o5p6q7",
      selectedAnswer: "O(log n)",
      isCorrect: true,
      attemptedAt: "2024-01-20T10:30:00.000Z"
    },
    {
      id: "attempt-002",
      questionId: "quiz-002",
      studentId: "b2c3d4e5-f6g7-h8i9-j0k1-l2m3n4o5p6q7",
      selectedAnswer: "Stack",
      isCorrect: true,
      attemptedAt: "2024-01-20T10:35:00.000Z"
    }
  ]
};

// Import function
function importSampleData() {
  console.log("🚀 Starting CampusConnect data import...");
  
  try {
    // Import colleges
    localStorage.setItem('campusconnect_colleges', JSON.stringify(sampleData.colleges));
    console.log(`✅ Imported ${sampleData.colleges.length} colleges`);
    
    // Import users
    localStorage.setItem('campusconnect_users', JSON.stringify(sampleData.users));
    console.log(`✅ Imported ${sampleData.users.length} users`);
    
    // Import courses
    localStorage.setItem('campusconnect_courses', JSON.stringify(sampleData.courses));
    console.log(`✅ Imported ${sampleData.courses.length} courses`);
    
    // Import announcements
    localStorage.setItem('campusconnect_announcements', JSON.stringify(sampleData.announcements));
    console.log(`✅ Imported ${sampleData.announcements.length} announcements`);
    
    // Import resources
    localStorage.setItem('campusconnect_resources', JSON.stringify(sampleData.resources));
    console.log(`✅ Imported ${sampleData.resources.length} resources`);
    
    // Import timetables
    localStorage.setItem('campusconnect_timetables', JSON.stringify(sampleData.timetables));
    console.log(`✅ Imported ${sampleData.timetables.length} timetable entries`);
    
    // Import lab guidance
    localStorage.setItem('campusconnect_lab_guidance', JSON.stringify(sampleData.labGuidance));
    console.log(`✅ Imported ${sampleData.labGuidance.length} lab guidance documents`);
    
    // Import submissions
    localStorage.setItem('campusconnect_submissions', JSON.stringify(sampleData.submissions));
    console.log(`✅ Imported ${sampleData.submissions.length} submissions`);
    
    // Import quiz questions
    localStorage.setItem('campusconnect_quiz_questions', JSON.stringify(sampleData.quizQuestions));
    console.log(`✅ Imported ${sampleData.quizQuestions.length} quiz questions`);
    
    // Import quiz attempts
    localStorage.setItem('campusconnect_quiz_attempts', JSON.stringify(sampleData.quizAttempts));
    console.log(`✅ Imported ${sampleData.quizAttempts.length} quiz attempts`);
    
    console.log("\n✨ Import completed successfully!");
    console.log("\n📝 Test Credentials:");
    console.log("\nMIT:");
    console.log("  Admin - Code: MIT2024, Password: Admin@MIT123");
    console.log("  Student - Email: john.doe@mit.edu, Password: Student123");
    console.log("\nStanford:");
    console.log("  Admin - Code: STAN2024, Password: Admin@Stan456");
    console.log("  Student - Email: sarah.williams@stanford.edu, Password: Student321");
    console.log("\nHarvard:");
    console.log("  Admin - Code: HARV2024, Password: Admin@Harv789");
    console.log("  Student - Email: emily.brown@harvard.edu, Password: Student654");
    console.log("\n🔄 Please refresh the page to see the imported data.");
    
  } catch (error) {
    console.error("❌ Import failed:", error);
  }
}

// Run the import
importSampleData();
