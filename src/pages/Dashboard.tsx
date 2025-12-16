import { useAuth } from '@/contexts/AuthContext';
import { storageService } from '@/services/storage';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Calendar,
  Bell,
  FileText,
  Users,
  GraduationCap,
  Clock,
  TrendingUp,
} from 'lucide-react';
import { useMemo } from 'react';

export default function Dashboard() {
  const { user } = useAuth();

  const stats = useMemo(() => {
    if (!user) return null;

    const announcements = storageService.getAnnouncementsByCollege(user.collegeId);
    const resources = storageService.getResourcesByCollege(user.collegeId);
    const courses = storageService.getCoursesByCollege(user.collegeId);

    if (user.role === 'student') {
      const submissions = storageService.getSubmissionsByStudent(user.id);
      const timetables = storageService
        .getTimetablesByCollege(user.collegeId)
        .filter((t) => t.year === user.year);

      return {
        announcements: announcements.length,
        resources: resources.length,
        submissions: submissions.length,
        todayClasses: timetables.filter((t) => {
          const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
          return t.day === today;
        }).length,
      };
    }

    const allSubmissions = storageService.getSubmissionsByCollege(user.collegeId);
    const students = storageService.getUsers().filter((u) => u.collegeId === user.collegeId && u.role === 'student');

    return {
      announcements: announcements.length,
      resources: resources.length,
      courses: courses.length,
      students: students.length,
      submissions: allSubmissions.length,
    };
  }, [user]);

  const recentAnnouncements = useMemo(() => {
    if (!user) return [];
    return storageService.getAnnouncementsByCollege(user.collegeId).slice(0, 3);
  }, [user]);

  const todayTimetable = useMemo(() => {
    if (!user || user.role !== 'student') return [];
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
    return storageService
      .getTimetablesByCollege(user.collegeId)
      .filter((t) => t.day === today && t.year === user.year)
      .sort((a, b) => a.startTime.localeCompare(b.startTime));
  }, [user]);

  if (!user) return null;

  return (
    <div className="container py-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Welcome back, {user.name}!</h1>
        <p className="text-muted-foreground mt-2">
          {user.role === 'admin'
            ? 'Manage your campus from this dashboard'
            : `${user.course} - Year ${user.year}`}
        </p>
      </div>

      {user.role === 'student' ? (
        <>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Today's Classes</CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats?.todayClasses || 0}</div>
                <p className="text-xs text-muted-foreground">Scheduled for today</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Announcements</CardTitle>
                <Bell className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats?.announcements || 0}</div>
                <p className="text-xs text-muted-foreground">Total announcements</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Resources</CardTitle>
                <BookOpen className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats?.resources || 0}</div>
                <p className="text-xs text-muted-foreground">Available resources</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">My Submissions</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats?.submissions || 0}</div>
                <p className="text-xs text-muted-foreground">Total submissions</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 xl:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Today's Timetable</CardTitle>
                <CardDescription>Your classes for today</CardDescription>
              </CardHeader>
              <CardContent>
                {todayTimetable.length > 0 ? (
                  <div className="space-y-4">
                    {todayTimetable.map((entry) => (
                      <div key={entry.id} className="flex items-start gap-4 p-4 border rounded-lg">
                        <Clock className="h-5 w-5 text-primary mt-0.5" />
                        <div className="flex-1">
                          <p className="font-medium">{entry.subject}</p>
                          <p className="text-sm text-muted-foreground">{entry.location}</p>
                          <p className="text-sm text-muted-foreground">
                            {entry.startTime} - {entry.endTime}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground text-center py-8">No classes scheduled for today</p>
                )}
                <Button asChild className="w-full mt-4" variant="outline">
                  <Link to="/timetable">View Full Timetable</Link>
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recent Announcements</CardTitle>
                <CardDescription>Latest updates from administration</CardDescription>
              </CardHeader>
              <CardContent>
                {recentAnnouncements.length > 0 ? (
                  <div className="space-y-4">
                    {recentAnnouncements.map((announcement) => (
                      <div key={announcement.id} className="p-4 border rounded-lg">
                        <h4 className="font-medium">{announcement.title}</h4>
                        <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                          {announcement.content}
                        </p>
                        <p className="text-xs text-muted-foreground mt-2">
                          {new Date(announcement.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground text-center py-8">No announcements yet</p>
                )}
                <Button asChild className="w-full mt-4" variant="outline">
                  <Link to="/announcements">View All Announcements</Link>
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <BookOpen className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Resource Library</CardTitle>
                <CardDescription>Access course materials and past papers</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full">
                  <Link to="/resources">Browse Resources</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <GraduationCap className="h-8 w-8 text-primary mb-2" />
                <CardTitle>AI Tools</CardTitle>
                <CardDescription>Chat, code generator, and daily quiz</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full">
                  <Link to="/ai-tools">Explore AI Tools</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <FileText className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Lab Guidance</CardTitle>
                <CardDescription>Access lab work guidance documents</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full">
                  <Link to="/lab-guidance">View Lab Guides</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </>
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Students</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats?.students || 0}</div>
                <p className="text-xs text-muted-foreground">Registered students</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Courses</CardTitle>
                <BookOpen className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats?.courses || 0}</div>
                <p className="text-xs text-muted-foreground">Active courses</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Announcements</CardTitle>
                <Bell className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats?.announcements || 0}</div>
                <p className="text-xs text-muted-foreground">Published</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Resources</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats?.resources || 0}</div>
                <p className="text-xs text-muted-foreground">Uploaded</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Submissions</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats?.submissions || 0}</div>
                <p className="text-xs text-muted-foreground">Student submissions</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Bell className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Manage Announcements</CardTitle>
                <CardDescription>Create and manage campus announcements</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full">
                  <Link to="/admin/announcements">Manage</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <BookOpen className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Manage Resources</CardTitle>
                <CardDescription>Upload and organize course materials</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full">
                  <Link to="/admin/resources">Manage</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Calendar className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Manage Timetable</CardTitle>
                <CardDescription>Edit class schedules and timings</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full">
                  <Link to="/admin/timetable">Manage</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <GraduationCap className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Manage Courses</CardTitle>
                <CardDescription>Add and manage course offerings</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full">
                  <Link to="/admin/courses">Manage</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <FileText className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Lab Guidance</CardTitle>
                <CardDescription>Upload lab work guidance documents</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full">
                  <Link to="/admin/lab-guidance">Manage</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Users className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Student Records</CardTitle>
                <CardDescription>View and manage student submissions</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full">
                  <Link to="/admin/submissions">View Records</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  );
}
