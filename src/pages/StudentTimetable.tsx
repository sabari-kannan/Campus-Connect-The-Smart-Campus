import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { storageService } from '@/services/storage';
import type { TimetableEntry, Course } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, Clock, MapPin } from 'lucide-react';

export default function StudentTimetable() {
  const { user } = useAuth();
  const [timetable, setTimetable] = useState<TimetableEntry[]>([]);
  const [userCourse, setUserCourse] = useState<Course | null>(null);

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const periods = ['1', '2', '3', '4', '5'];

  useEffect(() => {
    if (user?.collegeId && user?.course && user?.year) {
      loadTimetable();
    }
  }, [user]);

  const loadTimetable = () => {
    if (user?.collegeId && user?.course && user?.year) {
      const allCourses = storageService.getCoursesByCollege(user.collegeId);
      const course = allCourses.find(c => c.name === user.course);
      
      if (course) {
        setUserCourse(course);
        const allTimetables = storageService.getTimetablesByCollege(user.collegeId);
        const userTimetable = allTimetables.filter(
          t => t.courseId === course.id && t.year === user.year
        );
        setTimetable(userTimetable);
      }
    }
  };

  const getEntry = (day: string, period: string) => {
    return timetable.find(t => t.day === day && t.period === period);
  };

  const getCurrentDayIndex = () => {
    const today = new Date().getDay();
    return today === 0 ? -1 : today - 1;
  };

  const getTodaySchedule = () => {
    const dayIndex = getCurrentDayIndex();
    if (dayIndex === -1 || dayIndex >= days.length) return [];
    
    const today = days[dayIndex];
    return periods
      .map(period => getEntry(today, period))
      .filter(entry => entry !== undefined) as TimetableEntry[];
  };

  if (!user) return null;

  if (!user.course || !user.year) {
    return (
      <div className="container py-8">
        <Card>
          <CardHeader>
            <CardTitle>Timetable Not Available</CardTitle>
            <CardDescription>
              Please complete your profile with course and year information to view your timetable
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  const todaySchedule = getTodaySchedule();
  const currentDayIndex = getCurrentDayIndex();

  return (
    <div className="container py-8 space-y-6">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Calendar className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-bold">My Timetable</h1>
        </div>
        <p className="text-muted-foreground">
          {userCourse?.name} - Year {user.year}
        </p>
      </div>

      {todaySchedule.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Today's Schedule - {days[currentDayIndex]}
            </CardTitle>
            <CardDescription>
              Your classes for today
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {todaySchedule.map((entry) => (
                <div
                  key={entry.id}
                  className="flex items-start gap-3 p-3 rounded-lg border bg-card"
                >
                  <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary font-bold">
                    {entry.period}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold">{entry.subject}</h4>
                    <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      <span>{entry.location}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Weekly Schedule</CardTitle>
          <CardDescription>
            Your complete weekly timetable
          </CardDescription>
        </CardHeader>
        <CardContent>
          {timetable.length === 0 ? (
            <div className="text-center py-12">
              <Calendar className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No timetable available</h3>
              <p className="text-muted-foreground">
                Your timetable will appear here once created by administrators
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    <th className="border p-3 bg-muted font-semibold text-left min-w-[100px]">
                      Day / Period
                    </th>
                    {periods.map((period) => (
                      <th
                        key={period}
                        className="border p-3 bg-muted font-semibold text-center min-w-[150px]"
                      >
                        Period {period}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {days.map((day, dayIndex) => (
                    <tr
                      key={day}
                      className={dayIndex === currentDayIndex ? 'bg-primary/5' : ''}
                    >
                      <td className="border p-3 font-medium">
                        {day}
                        {dayIndex === currentDayIndex && (
                          <span className="ml-2 text-xs px-2 py-1 rounded-full bg-primary text-primary-foreground">
                            Today
                          </span>
                        )}
                      </td>
                      {periods.map((period) => {
                        const entry = getEntry(day, period);
                        return (
                          <td
                            key={`${day}-${period}`}
                            className="border p-3 text-center align-top"
                          >
                            {entry ? (
                              <div className="space-y-1">
                                <div className="font-semibold text-sm">
                                  {entry.subject}
                                </div>
                                <div className="flex items-center justify-center gap-1 text-xs text-muted-foreground">
                                  <MapPin className="w-3 h-3" />
                                  <span>{entry.location}</span>
                                </div>
                              </div>
                            ) : (
                              <span className="text-muted-foreground text-sm">-</span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Timetable Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-2">
            <div className="flex items-start gap-3 p-3 rounded-lg border">
              <div className="w-2 h-2 rounded-full bg-primary mt-2" />
              <div>
                <p className="font-medium">Course</p>
                <p className="text-sm text-muted-foreground">
                  {userCourse?.name || user.course}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-lg border">
              <div className="w-2 h-2 rounded-full bg-primary mt-2" />
              <div>
                <p className="font-medium">Academic Year</p>
                <p className="text-sm text-muted-foreground">
                  Year {user.year}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-lg border">
              <div className="w-2 h-2 rounded-full bg-primary mt-2" />
              <div>
                <p className="font-medium">Total Classes</p>
                <p className="text-sm text-muted-foreground">
                  {timetable.length} classes per week
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-lg border">
              <div className="w-2 h-2 rounded-full bg-primary mt-2" />
              <div>
                <p className="font-medium">Today's Classes</p>
                <p className="text-sm text-muted-foreground">
                  {todaySchedule.length} {todaySchedule.length === 1 ? 'class' : 'classes'} scheduled
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
