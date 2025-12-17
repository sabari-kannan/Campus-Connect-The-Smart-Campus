import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { storageService } from '@/services/storage';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { toast } from 'sonner';
import { Upload, FileText, Trash2, Download } from 'lucide-react';
import type { Resource, Course } from '@/types';

export default function AdminResources() {
  const { user } = useAuth();
  const [resources, setResources] = useState<Resource[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [courseId, setCourseId] = useState('');
  const [year, setYear] = useState('');
  const [category, setCategory] = useState<'material' | 'question-paper'>('material');
  const [file, setFile] = useState<File | null>(null);

  useEffect(() => {
    if (user?.collegeId) {
      loadData();
    }
  }, [user]);

  const loadData = () => {
    if (user?.collegeId) {
      const allResources = storageService.getResourcesByCollege(user.collegeId);
      setResources(allResources);
      const allCourses = storageService.getCoursesByCollege(user.collegeId);
      console.log('📚 Loaded courses:', allCourses.length, allCourses);
      setCourses(allCourses);
    }
  };

  if (!user) return null;

  const handleUpload = async () => {
    if (!title || !description || !courseId || !year || !file) {
      toast.error('Please fill all fields and select a file');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const resource: Resource = {
        id: `resource-${Date.now()}`,
        title,
        description,
        courseId,
        year,
        category,
        fileUrl: reader.result as string,
        fileName: file.name,
        fileSize: file.size,
        collegeId: user.collegeId,
        uploadedBy: user.id,
        createdAt: new Date().toISOString(),
      };

      storageService.addResource(resource);
      toast.success('Resource uploaded successfully!');
      
      setTitle('');
      setDescription('');
      setCourseId('');
      setYear('');
      setFile(null);
      setIsDialogOpen(false);
      loadData();
    };
    reader.readAsDataURL(file);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this resource?')) {
      storageService.deleteResource(id);
      toast.success('Resource deleted successfully!');
      loadData();
    }
  };

  return (
    <div className="container py-8 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Manage Resources</h1>
          <p className="text-muted-foreground mt-2">Upload and manage course materials</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Upload className="w-4 h-4 mr-2" />
              Upload Resource
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Upload New Resource</DialogTitle>
              <DialogDescription>Add course materials or past papers</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Chapter 5 Notes"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Input
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Brief description"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="course">Course</Label>
                <Select value={courseId} onValueChange={setCourseId}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select course" />
                  </SelectTrigger>
                  <SelectContent>
                    {courses.length === 0 ? (
                      <div className="px-2 py-6 text-center text-sm text-muted-foreground">
                        No courses available. Please add courses first.
                      </div>
                    ) : (
                      courses.map((c) => (
                        <SelectItem key={c.id} value={c.id}>
                          {c.name}
                        </SelectItem>
                      ))
                    )}
                  </SelectContent>
                </Select>
                {courses.length > 0 && (
                  <p className="text-xs text-muted-foreground">
                    {courses.length} courses available
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="year">Year</Label>
                <Select value={year} onValueChange={setYear}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select year" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">Year 1</SelectItem>
                    <SelectItem value="2">Year 2</SelectItem>
                    <SelectItem value="3">Year 3</SelectItem>
                    <SelectItem value="4">Year 4</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select value={category} onValueChange={(v) => setCategory(v as 'material' | 'question-paper')}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="material">Course Material</SelectItem>
                    <SelectItem value="question-paper">Question Paper</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="file">File</Label>
                <Input
                  id="file"
                  type="file"
                  accept=".pdf,.doc,.docx,.ppt,.pptx"
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                />
              </div>
              <Button onClick={handleUpload} className="w-full">
                Upload
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4">
        {resources.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <FileText className="w-12 h-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No resources uploaded yet</p>
            </CardContent>
          </Card>
        ) : (
          resources.map((resource) => {
            const course = courses.find((c) => c.id === resource.courseId);
            return (
            <Card key={resource.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle>{resource.title}</CardTitle>
                    <CardDescription>
                      {course?.name || 'Unknown Course'} - Year {resource.year} - {resource.category === 'material' ? 'Course Material' : 'Question Paper'}
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        const link = document.createElement('a');
                        link.href = resource.fileUrl;
                        link.download = resource.fileName;
                        link.click();
                      }}
                    >
                      <Download className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleDelete(resource.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span>{resource.fileName}</span>
                  <span>•</span>
                  <span>{(resource.fileSize / 1024).toFixed(2)} KB</span>
                  <span>•</span>
                  <span>{new Date(resource.createdAt).toLocaleDateString()}</span>
                </div>
              </CardContent>
            </Card>
            );
          })
        )}
      </div>
    </div>
  );
}
