import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { storageService } from '@/services/storage';
import type { LabGuidance, Course } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { FlaskConical, Download, FileText, Search, Filter, Youtube, ExternalLink } from 'lucide-react';
import { toast } from 'sonner';

export default function StudentLabGuidance() {
  const { user } = useAuth();
  const [labMaterials, setLabMaterials] = useState<LabGuidance[]>([]);
  const [filteredMaterials, setFilteredMaterials] = useState<LabGuidance[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [filterCourse, setFilterCourse] = useState('all');
  const [filterYear, setFilterYear] = useState('all');
  const [filterLanguage, setFilterLanguage] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  const programmingLanguages = [
    'Java', 'Python', 'C', 'C++', 'JavaScript',
    'PHP', 'Ruby', 'Go', 'Rust', 'Swift',
    'Kotlin', 'TypeScript', 'R', 'MATLAB',
    'Scala', 'Perl', 'Shell', 'SQL', 'Assembly'
  ];

  useEffect(() => {
    if (user?.collegeId) {
      loadData();
    }
  }, [user]);

  useEffect(() => {
    filterMaterials();
  }, [labMaterials, filterCourse, filterYear, filterLanguage, searchQuery]);

  const loadData = () => {
    if (user?.collegeId) {
      const allMaterials = storageService.getLabGuidanceByCollege(user.collegeId);
      setLabMaterials(allMaterials);
      
      const allCourses = storageService.getCoursesByCollege(user.collegeId);
      setCourses(allCourses);
    }
  };

  const filterMaterials = () => {
    let filtered = [...labMaterials];

    if (filterCourse !== 'all') {
      filtered = filtered.filter(m => m.courseId === filterCourse);
    }

    if (filterYear !== 'all') {
      filtered = filtered.filter(m => m.year === filterYear);
    }

    if (filterLanguage !== 'all') {
      filtered = filtered.filter(m => m.language === filterLanguage);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(m =>
        m.title.toLowerCase().includes(query) ||
        m.description.toLowerCase().includes(query) ||
        m.language.toLowerCase().includes(query)
      );
    }

    setFilteredMaterials(filtered);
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

  const getYouTubeSearchUrl = (language: string, topic: string) => {
    const query = `${language} programming tutorial ${topic}`;
    return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
  };

  const getYouTubeEmbedUrl = (language: string) => {
    const queries = {
      'Java': 'java programming tutorial',
      'Python': 'python programming tutorial',
      'C': 'c programming tutorial',
      'C++': 'cpp programming tutorial',
      'JavaScript': 'javascript programming tutorial',
      'PHP': 'php programming tutorial',
      'Ruby': 'ruby programming tutorial',
      'Go': 'golang programming tutorial',
      'Rust': 'rust programming tutorial',
      'Swift': 'swift programming tutorial',
      'Kotlin': 'kotlin programming tutorial',
      'TypeScript': 'typescript programming tutorial',
      'R': 'r programming tutorial',
      'MATLAB': 'matlab programming tutorial',
      'Scala': 'scala programming tutorial',
      'Perl': 'perl programming tutorial',
      'Shell': 'shell scripting tutorial',
      'SQL': 'sql tutorial',
      'Assembly': 'assembly language tutorial'
    };
    
    const query = queries[language as keyof typeof queries] || `${language} programming tutorial`;
    return `https://www.youtube.com/embed/videoseries?list=PLWKjhJtqVAbnqBxcdjVGgT3uVR10bzTEB&search_query=${encodeURIComponent(query)}`;
  };

  if (!user) return null;

  return (
    <div className="container py-8 space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <FlaskConical className="w-8 h-8 text-primary" />
            <h1 className="text-3xl font-bold">Lab Guidance</h1>
          </div>
          <p className="text-muted-foreground">
            Access lab materials and programming tutorials
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="w-5 h-5" />
            Filter Lab Materials
          </CardTitle>
          <CardDescription>
            Search and filter by course, year, and programming language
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
                  placeholder="Search materials..."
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
              <Label>Language</Label>
              <Select value={filterLanguage} onValueChange={setFilterLanguage}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Languages</SelectItem>
                  {programmingLanguages.map((lang) => (
                    <SelectItem key={lang} value={lang}>
                      {lang}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Available Lab Materials</CardTitle>
          <CardDescription>
            {filteredMaterials.length} {filteredMaterials.length === 1 ? 'material' : 'materials'} found
            {labMaterials.length !== filteredMaterials.length && ` (filtered from ${labMaterials.length} total)`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {filteredMaterials.length === 0 ? (
            <div className="text-center py-12">
              <FlaskConical className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">
                {labMaterials.length === 0 ? 'No lab materials available' : 'No materials found'}
              </h3>
              <p className="text-muted-foreground">
                {labMaterials.length === 0
                  ? 'Lab materials will appear here once uploaded by administrators'
                  : 'Try adjusting your filters or search query'
                }
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredMaterials.map((material) => (
                <Card key={material.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3 flex-1">
                        <FileText className="w-5 h-5 text-primary mt-1" />
                        <div className="flex-1">
                          <CardTitle className="text-lg">{material.title}</CardTitle>
                          <CardDescription className="mt-1">
                            {material.description}
                          </CardDescription>
                          <div className="mt-2 flex flex-wrap gap-3 text-sm">
                            <span className="px-2 py-1 rounded-md bg-primary/10 text-primary font-medium">
                              {getCourseName(material.courseId)}
                            </span>
                            <span className="px-2 py-1 rounded-md bg-secondary text-secondary-foreground">
                              Year {material.year}
                            </span>
                            <span className="px-2 py-1 rounded-md bg-accent text-accent-foreground">
                              {material.language}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => setSelectedVideo(material.language)}
                          title="Watch YouTube tutorials"
                        >
                          <Youtube className="w-4 h-4 text-red-600" />
                        </Button>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => handleDownload(material.fileUrl, material.fileName)}
                          title="Download material"
                        >
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4" />
                        <span>{material.fileName}</span>
                      </div>
                      <div>
                        Size: {formatFileSize(material.fileSize)}
                      </div>
                      <div>
                        Uploaded: {new Date(material.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                    <div className="mt-3">
                      <Button
                        variant="link"
                        size="sm"
                        className="h-auto p-0 text-primary"
                        onClick={() => window.open(getYouTubeSearchUrl(material.language, material.title), '_blank')}
                      >
                        <Youtube className="w-4 h-4 mr-2" />
                        Search {material.language} tutorials on YouTube
                        <ExternalLink className="w-3 h-3 ml-1" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={selectedVideo !== null} onOpenChange={() => setSelectedVideo(null)}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Youtube className="w-5 h-5 text-red-600" />
              {selectedVideo} Programming Tutorials
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="aspect-video rounded-lg overflow-hidden bg-muted">
              <iframe
                width="100%"
                height="100%"
                src={selectedVideo ? getYouTubeEmbedUrl(selectedVideo) : ''}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(selectedVideo + ' programming tutorial')}`, '_blank')}
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                Open in YouTube
              </Button>
              <Button
                variant="outline"
                onClick={() => setSelectedVideo(null)}
              >
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
