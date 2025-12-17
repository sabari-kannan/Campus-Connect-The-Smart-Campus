import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { storageService } from '@/services/storage';
import type { TimetableEntry, Course } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar, Edit, Save, X } from 'lucide-react';
import { toast } from 'sonner';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const PERIODS = ['1', '2', '3', '4', '5'];
const YEARS = ['1', '2', '3', '4'];

export default function AdminTimetable() {
  const { user } = useAuth();
  const [timetable, setTimetable] = useState<TimetableEntry[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [selectedYear, setSelectedYear] = useState('1');
  const [selectedCourse, setSelectedCourse] = useState('');
  const [editingCell, setEditingCell] = useState<{ day: string; period: string } | null>(null);
  const [editData, setEditData] = useState({
    subject: '',
    location: '',
  });

  useEffect(() => {
    loadData();
  }, [user]);

  const loadData = () => {
    if (user?.collegeId) {
      const allTimetable = storageService.getTimetablesByCollege(user.collegeId);
      setTimetable(allTimetable);
      const allCourses = storageService.getCoursesByCollege(user.collegeId);
      console.log('📚 Loaded courses for timetable:', allCourses.length, allCourses);
      setCourses(allCourses);
      if (allCourses.length > 0 && !selectedCourse) {
        setSelectedCourse(allCourses[0].id);
      }
    }
  };

  const getEntry = (day: string, period: string) => {
    return timetable.find(
      (entry) =>
        entry.day === day &&
        entry.period === period &&
        entry.year === selectedYear &&
        entry.courseId === selectedCourse
    );
  };

  const handleEdit = (day: string, period: string) => {
    const entry = getEntry(day, period);
    setEditingCell({ day, period });
    setEditData({
      subject: entry?.subject || '',
      location: entry?.location || '',
    });
  };

  const handleSave = () => {
    if (!editingCell) return;
    if (!user?.collegeId || !selectedCourse) {
      toast.error('Missing required information');
      return;
    }

    const existingEntry = getEntry(editingCell.day, editingCell.period);

    if (existingEntry) {
      // Update existing entry
      storageService.deleteTimetableEntry(existingEntry.id);
    }

    if (editData.subject.trim()) {
      // Create new entry
      const newEntry: TimetableEntry = {
        id: `timetable-${Date.now()}`,
        day: editingCell.day,
        period: editingCell.period,
        subject: editData.subject.trim(),
        location: editData.location.trim(),
        courseId: selectedCourse,
        year: selectedYear,
        collegeId: user.collegeId,
        createdAt: new Date().toISOString(),
      };
      storageService.addTimetableEntry(newEntry);
    }

    toast.success('Timetable updated successfully!');
    setEditingCell(null);
    loadData();
  };

  const handleCancel = () => {
    setEditingCell(null);
    setEditData({ subject: '', location: '' });
  };

  const selectedCourseName = courses.find((c) => c.id === selectedCourse)?.name || '';

  return (
    <div className="container py-8 space-y-6">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Calendar className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-bold">Manage Timetable</h1>
        </div>
        <p className="text-muted-foreground">
          Edit class schedules for all courses and years
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Timetable Editor</CardTitle>
          <CardDescription>
            Select course and year to edit the timetable
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <Label>Course</Label>
              <Select value={selectedCourse} onValueChange={setSelectedCourse}>
                <SelectTrigger>
                  <SelectValue placeholder="Select course" />
                </SelectTrigger>
                <SelectContent>
                  {courses.length === 0 ? (
                    <div className="px-2 py-6 text-center text-sm text-muted-foreground">
                      No courses available. Please add courses first.
                    </div>
                  ) : (
                    courses.map((course) => (
                      <SelectItem key={course.id} value={course.id}>
                        {course.name}
                      </SelectItem>
                    ))
                  )}
                </SelectContent>
              </Select>
              {courses.length > 0 && (
                <p className="text-xs text-muted-foreground mt-1">
                  {courses.length} courses available
                </p>
              )}
            </div>
            <div>
              <Label>Year</Label>
              <Select value={selectedYear} onValueChange={setSelectedYear}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {YEARS.map((year) => (
                    <SelectItem key={year} value={year}>
                      Year {year}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {selectedCourse && (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    <th className="border p-2 bg-muted font-medium text-left">
                      Period
                    </th>
                    {DAYS.map((day) => (
                      <th key={day} className="border p-2 bg-muted font-medium text-center">
                        {day}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {PERIODS.map((period) => (
                    <tr key={period}>
                      <td className="border p-2 bg-muted font-medium text-center">
                        Period {period}
                      </td>
                      {DAYS.map((day) => {
                        const entry = getEntry(day, period);
                        const isEditing =
                          editingCell?.day === day && editingCell?.period === period;

                        return (
                          <td key={`${day}-${period}`} className="border p-2">
                            {isEditing ? (
                              <div className="space-y-2">
                                <Input
                                  placeholder="Subject"
                                  value={editData.subject}
                                  onChange={(e) =>
                                    setEditData({ ...editData, subject: e.target.value })
                                  }
                                  className="h-8 text-sm"
                                />
                                <Input
                                  placeholder="Location"
                                  value={editData.location}
                                  onChange={(e) =>
                                    setEditData({ ...editData, location: e.target.value })
                                  }
                                  className="h-8 text-sm"
                                />
                                <div className="flex gap-1">
                                  <Button
                                    size="sm"
                                    onClick={handleSave}
                                    className="h-7 text-xs flex-1"
                                  >
                                    <Save className="w-3 h-3 mr-1" />
                                    Save
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={handleCancel}
                                    className="h-7 text-xs flex-1"
                                  >
                                    <X className="w-3 h-3 mr-1" />
                                    Cancel
                                  </Button>
                                </div>
                              </div>
                            ) : (
                              <div
                                className="min-h-[80px] cursor-pointer hover:bg-muted/50 p-2 rounded transition-colors"
                                onClick={() => handleEdit(day, period)}
                              >
                                {entry ? (
                                  <div className="space-y-1">
                                    <div className="font-medium text-sm">{entry.subject}</div>
                                    {entry.location && (
                                      <div className="text-xs text-muted-foreground">
                                        📍 {entry.location}
                                      </div>
                                    )}
                                    <Button
                                      size="sm"
                                      variant="ghost"
                                      className="h-6 text-xs mt-1"
                                    >
                                      <Edit className="w-3 h-3 mr-1" />
                                      Edit
                                    </Button>
                                  </div>
                                ) : (
                                  <div className="flex items-center justify-center h-full text-muted-foreground text-sm">
                                    Click to add
                                  </div>
                                )}
                              </div>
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

          {!selectedCourse && (
            <div className="text-center py-12 text-muted-foreground">
              Please select a course to edit the timetable
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="border-blue-500/50 bg-blue-500/5">
        <CardHeader>
          <CardTitle className="text-blue-600">💡 Tips</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <p>• Click on any cell to edit the subject and location</p>
          <p>• Leave subject empty to remove an entry</p>
          <p>• Changes are saved immediately</p>
          <p>• Students will see the updated timetable instantly</p>
        </CardContent>
      </Card>
    </div>
  );
}
