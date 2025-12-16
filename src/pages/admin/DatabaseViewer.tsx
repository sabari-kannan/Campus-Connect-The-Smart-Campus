import { useState } from 'react';
import { storageService } from '@/services/storage';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import { Database, Download, Upload, Trash2, RefreshCw } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function DatabaseViewer() {
  const [refreshKey, setRefreshKey] = useState(0);

  const colleges = storageService.getColleges();
  const users = storageService.getUsers();
  const courses = storageService.getCourses();
  const announcements = storageService.getAnnouncements();
  const resources = storageService.getResources();
  const timetable = storageService.getTimetables();
  const submissions = storageService.getSubmissions();
  const labGuidance = storageService.getLabGuidance();

  const handleExport = () => {
    const data = {
      colleges,
      users,
      courses,
      announcements,
      resources,
      timetable,
      submissions,
      labGuidance,
      exportedAt: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `campusconnect-database-${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success('Database exported successfully!');
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const data = JSON.parse(event.target?.result as string);
          
          if (confirm('This will replace all existing data. Are you sure?')) {
            localStorage.setItem('colleges', JSON.stringify(data.colleges || []));
            localStorage.setItem('users', JSON.stringify(data.users || []));
            localStorage.setItem('courses', JSON.stringify(data.courses || []));
            localStorage.setItem('announcements', JSON.stringify(data.announcements || []));
            localStorage.setItem('resources', JSON.stringify(data.resources || []));
            localStorage.setItem('timetable', JSON.stringify(data.timetable || []));
            localStorage.setItem('submissions', JSON.stringify(data.submissions || []));
            localStorage.setItem('labGuidance', JSON.stringify(data.labGuidance || []));
            
            setRefreshKey(prev => prev + 1);
            toast.success('Database imported successfully!');
            window.location.reload();
          }
        } catch (error) {
          toast.error('Failed to import database. Invalid file format.');
        }
      };
      reader.readAsText(file);
    };
    input.click();
  };

  const handleClearAll = () => {
    if (confirm('⚠️ WARNING: This will delete ALL data from the database. This action cannot be undone. Are you sure?')) {
      if (confirm('Are you ABSOLUTELY sure? This will remove all colleges, users, courses, and content.')) {
        localStorage.clear();
        setRefreshKey(prev => prev + 1);
        toast.success('All data cleared successfully!');
        setTimeout(() => window.location.href = '/login', 1500);
      }
    }
  };

  const handleRefresh = () => {
    setRefreshKey(prev => prev + 1);
    toast.success('Data refreshed!');
  };

  const renderTable = (data: any[], title: string) => {
    if (data.length === 0) {
      return (
        <div className="text-center py-8 text-muted-foreground">
          No {title.toLowerCase()} found
        </div>
      );
    }

    const keys = Object.keys(data[0]);

    return (
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b bg-muted/50">
              <th className="p-2 text-left font-medium">#</th>
              {keys.map((key) => (
                <th key={key} className="p-2 text-left font-medium">
                  {key}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => (
              <tr key={index} className="border-b hover:bg-muted/30">
                <td className="p-2 text-muted-foreground">{index + 1}</td>
                {keys.map((key) => (
                  <td key={key} className="p-2 max-w-xs truncate">
                    {typeof item[key] === 'object' 
                      ? JSON.stringify(item[key]) 
                      : String(item[key] || '-')}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  const stats = [
    { label: 'Colleges', count: colleges.length, color: 'bg-blue-500' },
    { label: 'Users', count: users.length, color: 'bg-green-500' },
    { label: 'Courses', count: courses.length, color: 'bg-purple-500' },
    { label: 'Announcements', count: announcements.length, color: 'bg-orange-500' },
    { label: 'Resources', count: resources.length, color: 'bg-pink-500' },
    { label: 'Timetable Entries', count: timetable.length, color: 'bg-indigo-500' },
    { label: 'Submissions', count: submissions.length, color: 'bg-yellow-500' },
    { label: 'Lab Guidance', count: labGuidance.length, color: 'bg-red-500' },
  ];

  return (
    <div className="container py-8 space-y-6" key={refreshKey}>
      <div className="flex justify-between items-start">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Database className="w-8 h-8 text-primary" />
            <h1 className="text-3xl font-bold">Database Viewer</h1>
          </div>
          <p className="text-muted-foreground">
            View and manage all localStorage data
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleRefresh}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
          <Button variant="outline" onClick={handleExport}>
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button variant="outline" onClick={handleImport}>
            <Upload className="w-4 h-4 mr-2" />
            Import
          </Button>
          <Button variant="destructive" onClick={handleClearAll}>
            <Trash2 className="w-4 h-4 mr-2" />
            Clear All
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="pb-2">
              <CardDescription>{stat.label}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${stat.color}`} />
                <span className="text-2xl font-bold">{stat.count}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Database Tables</CardTitle>
          <CardDescription>Browse all data stored in localStorage</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="colleges" className="w-full">
            <TabsList className="grid w-full grid-cols-4 lg:grid-cols-8">
              <TabsTrigger value="colleges">
                Colleges
                <Badge variant="secondary" className="ml-2">{colleges.length}</Badge>
              </TabsTrigger>
              <TabsTrigger value="users">
                Users
                <Badge variant="secondary" className="ml-2">{users.length}</Badge>
              </TabsTrigger>
              <TabsTrigger value="courses">
                Courses
                <Badge variant="secondary" className="ml-2">{courses.length}</Badge>
              </TabsTrigger>
              <TabsTrigger value="announcements">
                Announcements
                <Badge variant="secondary" className="ml-2">{announcements.length}</Badge>
              </TabsTrigger>
              <TabsTrigger value="resources">
                Resources
                <Badge variant="secondary" className="ml-2">{resources.length}</Badge>
              </TabsTrigger>
              <TabsTrigger value="timetable">
                Timetable
                <Badge variant="secondary" className="ml-2">{timetable.length}</Badge>
              </TabsTrigger>
              <TabsTrigger value="submissions">
                Submissions
                <Badge variant="secondary" className="ml-2">{submissions.length}</Badge>
              </TabsTrigger>
              <TabsTrigger value="labGuidance">
                Lab Guidance
                <Badge variant="secondary" className="ml-2">{labGuidance.length}</Badge>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="colleges" className="mt-4">
              {renderTable(colleges, 'Colleges')}
            </TabsContent>

            <TabsContent value="users" className="mt-4">
              {renderTable(users, 'Users')}
            </TabsContent>

            <TabsContent value="courses" className="mt-4">
              {renderTable(courses, 'Courses')}
            </TabsContent>

            <TabsContent value="announcements" className="mt-4">
              {renderTable(announcements, 'Announcements')}
            </TabsContent>

            <TabsContent value="resources" className="mt-4">
              {renderTable(resources, 'Resources')}
            </TabsContent>

            <TabsContent value="timetable" className="mt-4">
              {renderTable(timetable, 'Timetable Entries')}
            </TabsContent>

            <TabsContent value="submissions" className="mt-4">
              {renderTable(submissions, 'Submissions')}
            </TabsContent>

            <TabsContent value="labGuidance" className="mt-4">
              {renderTable(labGuidance, 'Lab Guidance')}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <Card className="border-yellow-500/50 bg-yellow-500/5">
        <CardHeader>
          <CardTitle className="text-yellow-600">⚠️ Important Notes</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <p>• All data is stored in browser localStorage</p>
          <p>• Clearing browser data will delete all information</p>
          <p>• Export data regularly to prevent data loss</p>
          <p>• Import function will replace all existing data</p>
          <p>• File URLs in resources and submissions are base64 encoded</p>
        </CardContent>
      </Card>
    </div>
  );
}
