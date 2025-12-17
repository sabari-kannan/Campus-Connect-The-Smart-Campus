import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { storageService } from '@/services/storage';
import type { Resource, Course } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { BookOpen, Download, FileText, Search, Filter } from 'lucide-react';
import { toast } from 'sonner';

export default function StudentResources() {
  const { user } = useAuth();
  const [resources, setResources] = useState<Resource[]>([]);
  const [filteredResources, setFilteredResources] = useState<Resource[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [filterCourse, setFilterCourse] = useState('all');
  const [filterYear, setFilterYear] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (user?.collegeId) {
      loadData();
    }
  }, [user]);

  useEffect(() => {
    filterResources();
  }, [resources, filterCourse, filterYear, filterCategory, searchQuery]);

  const loadData = () => {
    if (user?.collegeId) {
      const allResources = storageService.getResourcesByCollege(user.collegeId);
      setResources(allResources);
      
      const allCourses = storageService.getCoursesByCollege(user.collegeId);
      setCourses(allCourses);
    }
  };

  const filterResources = () => {
    let filtered = [...resources];

    if (filterCourse !== 'all') {
      filtered = filtered.filter(r => r.courseId === filterCourse);
    }

    if (filterYear !== 'all') {
      filtered = filtered.filter(r => r.year === filterYear);
    }

    if (filterCategory !== 'all') {
      filtered = filtered.filter(r => r.category === filterCategory);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(r =>
        r.title.toLowerCase().includes(query) ||
        r.description.toLowerCase().includes(query) ||
        r.fileName.toLowerCase().includes(query)
      );
    }

    setFilteredResources(filtered);
  };

  const handleDownload = (fileUrl: string, fileName: string) => {
    const link = document.createElement('a');
    link.href = fileUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('Download started');
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  };

  const getCourseName = (courseId: string) => {
    const course = courses.find(c => c.id === courseId);
    return course?.name || 'Unknown Course';
  };

  const getCategoryLabel = (category: string) => {
    return category === 'material' ? 'Course Material' : 'Question Paper';
  };

  if (!user) return null;

  return (
    <div className="container py-8 space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <BookOpen className="w-8 h-8 text-primary" />
            <h1 className="text-3xl font-bold">Resource Library</h1>
          </div>
          <p className="text-muted-foreground">
            Browse and download course materials and past papers
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="w-5 h-5" />
            Filter Resources
          </CardTitle>
          <CardDescription>
            Search and filter resources by course, year, and category
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-2">
              <Label htmlFor="search">Search</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search resources..."
                  className="pl-9"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Course</Label>
              <Select value={filterCourse} onValueChange={setFilterCourse}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Courses</SelectItem>
                  {courses.map((course) => (
                    <SelectItem key={course.id} value={course.id}>
                      {course.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Year</Label>
              <Select value={filterYear} onValueChange={setFilterYear}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Years</SelectItem>
                  <SelectItem value="1">Year 1</SelectItem>
                  <SelectItem value="2">Year 2</SelectItem>
                  <SelectItem value="3">Year 3</SelectItem>
                  <SelectItem value="4">Year 4</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Category</Label>
              <Select value={filterCategory} onValueChange={setFilterCategory}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="material">Course Materials</SelectItem>
                  <SelectItem value="question-paper">Question Papers</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Available Resources</CardTitle>
          <CardDescription>
            {filteredResources.length} {filteredResources.length === 1 ? 'resource' : 'resources'} found
            {resources.length !== filteredResources.length && ` (filtered from ${resources.length} total)`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {filteredResources.length === 0 ? (
            <div className="text-center py-12">
              <BookOpen className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">
                {resources.length === 0 ? 'No resources available' : 'No resources found'}
              </h3>
              <p className="text-muted-foreground">
                {resources.length === 0
                  ? 'Resources will appear here once uploaded by administrators'
                  : 'Try adjusting your filters or search query'
                }
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredResources.map((resource) => (
                <Card key={resource.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3 flex-1">
                        <FileText className="w-5 h-5 text-primary mt-1" />
                        <div className="flex-1">
                          <CardTitle className="text-lg">{resource.title}</CardTitle>
                          <CardDescription className="mt-1">
                            {resource.description}
                          </CardDescription>
                          <div className="mt-2 flex flex-wrap gap-3 text-sm">
                            <span className="px-2 py-1 rounded-md bg-primary/10 text-primary font-medium">
                              {getCourseName(resource.courseId)}
                            </span>
                            <span className="px-2 py-1 rounded-md bg-secondary text-secondary-foreground">
                              Year {resource.year}
                            </span>
                            <span className="px-2 py-1 rounded-md bg-accent text-accent-foreground">
                              {getCategoryLabel(resource.category)}
                            </span>
                          </div>
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handleDownload(resource.fileUrl, resource.fileName)}
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4" />
                        <span>{resource.fileName}</span>
                      </div>
                      <div>
                        Size: {formatFileSize(resource.fileSize)}
                      </div>
                      <div>
                        Uploaded: {new Date(resource.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
