import { useAuth } from '@/contexts/AuthContext';
import { storageService } from '@/services/storage';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { 
  Users, 
  BookOpen, 
  Bell, 
  Calendar, 
  FileText, 
  Upload,
  Eye,
  Settings,
  Database
} from 'lucide-react';

export default function AdminDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  const college = storageService.getCollegeById(user.collegeId);
  const students = storageService.getUsers().filter((u) => u.collegeId === user.collegeId && u.role === 'student');
  const courses = storageService.getCoursesByCollege(user.collegeId);
  const announcements = storageService.getAnnouncementsByCollege(user.collegeId);
  const resources = storageService.getResourcesByCollege(user.collegeId);
  const submissions = storageService.getSubmissions().filter((s) => {
    const student = storageService.getUserById(s.studentId);
    return student?.collegeId === user.collegeId;
  });

  const stats = [
    { title: 'Total Students', value: students.length, icon: Users, color: 'text-blue-600' },
    { title: 'Courses', value: courses.length, icon: BookOpen, color: 'text-green-600' },
    { title: 'Announcements', value: announcements.length, icon: Bell, color: 'text-orange-600' },
    { title: 'Resources', value: resources.length, icon: FileText, color: 'text-purple-600' },
  ];

  const quickActions = [
    {
      title: 'Manage Resources',
      description: 'Upload and manage course materials',
      icon: Upload,
      action: () => navigate('/admin/resources'),
      color: 'bg-blue-500',
    },
    {
      title: 'Create Announcement',
      description: 'Post new announcements',
      icon: Bell,
      action: () => navigate('/admin/announcements'),
      color: 'bg-orange-500',
    },
    {
      title: 'Manage Timetable',
      description: 'Edit class schedules',
      icon: Calendar,
      action: () => navigate('/admin/timetable'),
      color: 'bg-green-500',
    },
    {
      title: 'Lab Guidance',
      description: 'Upload lab materials',
      icon: BookOpen,
      action: () => navigate('/admin/lab-guidance'),
      color: 'bg-purple-500',
    },
    {
      title: 'View Submissions',
      description: `${submissions.length} student submissions`,
      icon: Eye,
      action: () => navigate('/admin/submissions'),
      color: 'bg-pink-500',
    },
    {
      title: 'Manage Courses',
      description: 'Add or edit courses',
      icon: Settings,
      action: () => navigate('/admin/courses'),
      color: 'bg-indigo-500',
    },
    {
      title: 'Database Viewer',
      description: 'View and export all data',
      icon: Database,
      action: () => navigate('/admin/database'),
      color: 'bg-slate-500',
    },
  ];

  return (
    <div className="container py-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <p className="text-muted-foreground mt-2">
          Welcome back, Administrator of {college?.name}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4">Quick Actions</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {quickActions.map((action) => (
            <Card key={action.title} className="hover:shadow-lg transition-shadow cursor-pointer" onClick={action.action}>
              <CardHeader>
                <div className={`w-12 h-12 rounded-lg ${action.color} flex items-center justify-center mb-4`}>
                  <action.icon className="w-6 h-6 text-white" />
                </div>
                <CardTitle>{action.title}</CardTitle>
                <CardDescription>{action.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full">
                  Open
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Latest updates from your campus</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {announcements.slice(0, 3).map((announcement) => (
              <div key={announcement.id} className="flex items-start gap-4 pb-4 border-b last:border-0">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Bell className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium">{announcement.title}</h4>
                  <p className="text-sm text-muted-foreground line-clamp-2">{announcement.content}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {new Date(announcement.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
            {announcements.length === 0 && (
              <p className="text-center text-muted-foreground py-8">No announcements yet</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
