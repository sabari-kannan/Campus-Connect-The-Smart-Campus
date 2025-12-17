import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { storageService } from '@/services/storage';
import type { LabGuidance, Course } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { BookOpen, Plus, Download, Trash2, FileText } from 'lucide-react';
import { toast } from 'sonner';

const PROGRAMMING_LANGUAGES = [
  'Java',
  'Python',
  'C',
  'C++',
  'JavaScript',
  'TypeScript',
  'C#',
  'PHP',
  'Ruby',
  'Go',
  'Rust',
  'Swift',
  'Kotlin',
  'R',
  'MATLAB',
  'SQL',
  'HTML/CSS',
  'Assembly',
];

const YEARS = ['1', '2', '3', '4'];

export default function AdminLabGuidance() {
  const { user } = useAuth();
  const [labGuidance, setLabGuidance] = useState<LabGuidance[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    courseId: '',
    year: '1',
    language: 'Python',
    labSession: '',
  });
  const [file, setFile] = useState<File | null>(null);

  useEffect(() => {
    loadData();
  }, [user]);

  const loadData = () => {
    if (user?.collegeId) {
      const allGuidance = storageService.getLabGuidance().filter(
        (g) => g.collegeId === user.collegeId
      );
      setLabGuidance(
        allGuidance.sort(
          (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        )
      );
      const allCourses = storageService.getCoursesByCollege(user.collegeId);
      setCourses(allCourses);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.size > 10 * 1024 * 1024) {
        toast.error('File size must be less than 10MB');
        return;
      }
      setFile(selectedFile);
    }
  };

  const handleSubmit = () => {
    if (!formData.title.trim() || !formData.courseId || !formData.labSession.trim() || !file) {
      toast.error('Please fill in all required fields and select a file');
      return;
    }

    if (!user?.collegeId) {
      toast.error('User college information not found');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const newGuidance: LabGuidance = {
        id: `lab-${Date.now()}`,
        title: formData.title.trim(),
        description: formData.description.trim(),
        courseId: formData.courseId,
        year: formData.year,
        language: formData.language,
        labSession: formData.labSession.trim(),
        fileUrl: reader.result as string,
        fileName: file.name,
        fileSize: file.size,
        collegeId: user.collegeId,
        uploadedBy: user.id,
        createdAt: new Date().toISOString(),
      };

      storageService.addLabGuidance(newGuidance);
      toast.success('Lab guidance uploaded successfully!');

      setFormData({
        title: '',
        description: '',
        courseId: '',
        year: '1',
        language: 'Python',
        labSession: '',
      });
      setFile(null);
      setOpen(false);
      loadData();
    };
    reader.readAsDataURL(file);
  };

  const handleDownload = (guidance: LabGuidance) => {
    const link = document.createElement('a');
    link.href = guidance.fileUrl;
    link.download = guidance.fileName;
    link.click();
    toast.success('Download started!');
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this lab guidance?')) {
      storageService.deleteLabGuidance(id);
      toast.success('Lab guidance deleted successfully!');
      loadData();
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  };

  const getCourseName = (courseId: string) => {
    return courses.find((c) => c.id === courseId)?.name || 'Unknown Course';
  };

  return (
    <div className="container py-8 space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <BookOpen className="w-8 h-8 text-primary" />
            <h1 className="text-3xl font-bold">Lab Guidance</h1>
          </div>
          <p className="text-muted-foreground">
            Upload and manage lab materials for students
          </p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Upload Lab Material
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Upload Lab Guidance</DialogTitle>
              <DialogDescription>
                Add new lab materials for students
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="title">Title *</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g., Lab 1: Introduction to Python"
                />
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Brief description of the lab"
                  rows={3}
                />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <Label htmlFor="course">Course *</Label>
                  <Select
                    value={formData.courseId}
                    onValueChange={(value) => setFormData({ ...formData, courseId: value })}
                  >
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
                  <Label htmlFor="year">Year *</Label>
                  <Select
                    value={formData.year}
                    onValueChange={(value) => setFormData({ ...formData, year: value })}
                  >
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
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <Label htmlFor="language">Programming Language *</Label>
                  <Select
                    value={formData.language}
                    onValueChange={(value) => setFormData({ ...formData, language: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {PROGRAMMING_LANGUAGES.map((lang) => (
                        <SelectItem key={lang} value={lang}>
                          {lang}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="labSession">Lab Session *</Label>
                  <Input
                    id="labSession"
                    value={formData.labSession}
                    onChange={(e) => setFormData({ ...formData, labSession: e.target.value })}
                    placeholder="e.g., Lab 1, Week 3"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="file">File *</Label>
                <Input
                  id="file"
                  type="file"
                  onChange={handleFileChange}
                  accept=".pdf,.doc,.docx,.ppt,.pptx,.txt,.zip"
                />
                <p className="text-sm text-muted-foreground mt-1">
                  Supported formats: PDF, DOC, DOCX, PPT, PPTX, TXT, ZIP (Max: 10MB)
                </p>
                {file && (
                  <p className="text-sm text-green-600 mt-2">
                    ✓ Selected: {file.name} ({formatFileSize(file.size)})
                  </p>
                )}
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSubmit}>Upload</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4">
        {labGuidance.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <BookOpen className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No lab guidance materials yet</p>
              <p className="text-sm text-muted-foreground mt-1">
                Upload your first lab material to get started
              </p>
            </CardContent>
          </Card>
        ) : (
          labGuidance.map((guidance) => (
            <Card key={guidance.id}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <CardTitle>{guidance.title}</CardTitle>
                    <CardDescription>
                      {getCourseName(guidance.courseId)} • Year {guidance.year} • {guidance.language}
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDownload(guidance)}
                    >
                      <Download className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDelete(guidance.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {guidance.description && (
                  <p className="text-sm text-muted-foreground">{guidance.description}</p>
                )}
                <div className="flex flex-wrap gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-muted-foreground" />
                    <span>{guidance.fileName}</span>
                  </div>
                  <div className="text-muted-foreground">
                    {formatFileSize(guidance.fileSize)}
                  </div>
                  <div className="text-muted-foreground">
                    Lab: {guidance.labSession}
                  </div>
                  <div className="text-muted-foreground">
                    {new Date(guidance.createdAt).toLocaleDateString()}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
