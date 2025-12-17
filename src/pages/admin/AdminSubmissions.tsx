import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { storageService } from '@/services/storage';
import type { Submission, User } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { FileText, Download, Eye, Lock, Unlock, Search } from 'lucide-react';
import { toast } from 'sonner';

export default function AdminSubmissions() {
  const { user } = useAuth();
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [filteredSubmissions, setFilteredSubmissions] = useState<Submission[]>([]);
  const [students, setStudents] = useState<User[]>([]);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [password, setPassword] = useState('');
  const [filterYear, setFilterYear] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (user?.collegeId && isUnlocked) {
      loadData();
    }
  }, [user, isUnlocked]);

  useEffect(() => {
    filterSubmissions();
  }, [submissions, filterYear, searchQuery]);

  const loadData = () => {
    if (user?.collegeId) {
      const allSubmissions = storageService.getSubmissionsByCollege(user.collegeId);
      setSubmissions(allSubmissions);
      
      const allStudents = storageService.getUsersByCollege(user.collegeId)
        .filter(u => u.role === 'student');
      setStudents(allStudents);
    }
  };

  const filterSubmissions = () => {
    let filtered = [...submissions];

    if (filterYear !== 'all') {
      filtered = filtered.filter(sub => {
        const student = students.find(s => s.id === sub.studentId);
        return student?.year === filterYear;
      });
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(sub => {
        const student = students.find(s => s.id === sub.studentId);
        return (
          sub.title.toLowerCase().includes(query) ||
          sub.description.toLowerCase().includes(query) ||
          sub.fileName.toLowerCase().includes(query) ||
          student?.name.toLowerCase().includes(query) ||
          student?.email.toLowerCase().includes(query)
        );
      });
    }

    setFilteredSubmissions(filtered);
  };

  const handleUnlock = () => {
    const college = storageService.getColleges().find(c => c.id === user?.collegeId);
    if (password === college?.adminPassword) {
      setIsUnlocked(true);
      toast.success('Access granted!');
    } else {
      toast.error('Incorrect password');
    }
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

  const getStudentInfo = (studentId: string) => {
    return students.find(s => s.id === studentId);
  };

  if (!user) return null;

  if (!isUnlocked) {
    return (
      <div className="container py-8">
        <div className="max-w-md mx-auto">
          <Card>
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <Lock className="w-16 h-16 text-primary" />
              </div>
              <CardTitle>Student Records Access</CardTitle>
              <CardDescription>
                Enter admin password to view student submissions
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="password">Admin Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleUnlock()}
                  placeholder="Enter admin password"
                />
              </div>
              <Button className="w-full" onClick={handleUnlock}>
                <Unlock className="w-4 h-4 mr-2" />
                Unlock Access
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-8 space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <FileText className="w-8 h-8 text-primary" />
            <h1 className="text-3xl font-bold">Student Submissions</h1>
          </div>
          <p className="text-muted-foreground">
            View and download student assignments and projects
          </p>
        </div>
        <Button variant="outline" onClick={() => setIsUnlocked(false)}>
          <Lock className="w-4 h-4 mr-2" />
          Lock Access
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Filter Submissions</CardTitle>
          <CardDescription>
            Search and filter student submissions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="search">Search</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by title, student name, or file..."
                  className="pl-9"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Filter by Year</Label>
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
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>All Submissions</CardTitle>
          <CardDescription>
            {filteredSubmissions.length} {filteredSubmissions.length === 1 ? 'submission' : 'submissions'} found
            {submissions.length !== filteredSubmissions.length && ` (filtered from ${submissions.length} total)`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {filteredSubmissions.length === 0 ? (
            <div className="text-center py-12">
              <FileText className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">
                {submissions.length === 0 ? 'No submissions yet' : 'No submissions found'}
              </h3>
              <p className="text-muted-foreground">
                {submissions.length === 0 
                  ? 'Students haven\'t uploaded any submissions yet'
                  : 'Try adjusting your filters or search query'
                }
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredSubmissions.map((submission) => {
                const student = getStudentInfo(submission.studentId);
                return (
                  <Card key={submission.id}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3 flex-1">
                          <FileText className="w-5 h-5 text-primary mt-1" />
                          <div className="flex-1">
                            <CardTitle className="text-lg">{submission.title}</CardTitle>
                            <CardDescription className="mt-1">
                              {submission.description}
                            </CardDescription>
                            {student && (
                              <div className="mt-2 flex flex-wrap gap-3 text-sm">
                                <span className="text-muted-foreground">
                                  Student: <span className="font-medium text-foreground">{student.name}</span>
                                </span>
                                <span className="text-muted-foreground">
                                  Email: <span className="font-medium text-foreground">{student.email}</span>
                                </span>
                                {student.year && (
                                  <span className="text-muted-foreground">
                                    Year: <span className="font-medium text-foreground">{student.year}</span>
                                  </span>
                                )}
                                {student.course && (
                                  <span className="text-muted-foreground">
                                    Course: <span className="font-medium text-foreground">{student.course}</span>
                                  </span>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => handleDownload(submission.fileUrl, submission.fileName)}
                        >
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <FileText className="w-4 h-4" />
                          <span>{submission.fileName}</span>
                        </div>
                        <div>
                          Size: {formatFileSize(submission.fileSize)}
                        </div>
                        <div>
                          Submitted: {new Date(submission.createdAt).toLocaleString()}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Statistics</CardTitle>
          <CardDescription>
            Overview of student submissions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <div className="p-4 rounded-lg border">
              <p className="text-sm text-muted-foreground mb-1">Total Submissions</p>
              <p className="text-2xl font-bold">{submissions.length}</p>
            </div>
            <div className="p-4 rounded-lg border">
              <p className="text-sm text-muted-foreground mb-1">Active Students</p>
              <p className="text-2xl font-bold">
                {new Set(submissions.map(s => s.studentId)).size}
              </p>
            </div>
            <div className="p-4 rounded-lg border">
              <p className="text-sm text-muted-foreground mb-1">Total Size</p>
              <p className="text-2xl font-bold">
                {formatFileSize(submissions.reduce((sum, s) => sum + s.fileSize, 0))}
              </p>
            </div>
            <div className="p-4 rounded-lg border">
              <p className="text-sm text-muted-foreground mb-1">This Week</p>
              <p className="text-2xl font-bold">
                {submissions.filter(s => {
                  const weekAgo = new Date();
                  weekAgo.setDate(weekAgo.getDate() - 7);
                  return new Date(s.createdAt) > weekAgo;
                }).length}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
