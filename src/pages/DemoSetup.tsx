import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { initializeDemoData, clearAllData, getDemoCredentials } from '@/lib/demoData';
import { Database, Trash2, Copy, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';

export default function DemoSetup() {
  const navigate = useNavigate();
  const [initialized, setInitialized] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const credentials = getDemoCredentials();

  const handleInitialize = () => {
    const success = initializeDemoData();
    if (success) {
      setInitialized(true);
      toast.success('Demo data initialized successfully!');
    } else {
      toast.info('Demo data already exists');
      setInitialized(true);
    }
  };

  const handleClear = () => {
    if (confirm('Are you sure you want to clear all data? This cannot be undone.')) {
      clearAllData();
      setInitialized(false);
      toast.success('All data cleared successfully!');
    }
  };

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    toast.success('Copied to clipboard!');
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div className="container max-w-4xl py-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="w-6 h-6" />
            Demo Data Setup
          </CardTitle>
          <CardDescription>
            Initialize CampusConnect with demo data for testing and demonstration purposes
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <Alert>
            <AlertDescription>
              This will create a demo college (Brunel University) with code <strong>BRU06</strong>,
              sample courses, students, announcements, and timetable entries.
            </AlertDescription>
          </Alert>

          <div className="flex gap-4">
            <Button onClick={handleInitialize} className="flex-1">
              <Database className="w-4 h-4 mr-2" />
              Initialize Demo Data
            </Button>
            <Button onClick={handleClear} variant="destructive" className="flex-1">
              <Trash2 className="w-4 h-4 mr-2" />
              Clear All Data
            </Button>
          </div>

          {initialized && (
            <div className="space-y-4 pt-4 border-t">
              <h3 className="font-semibold text-lg">Demo Credentials</h3>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">College Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">College Name</p>
                      <p className="font-medium">{credentials.college.name}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">College Code</p>
                      <p className="font-mono font-bold text-lg">{credentials.college.code}</p>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => copyToClipboard(credentials.college.code, 'code')}
                    >
                      {copiedField === 'code' ? (
                        <CheckCircle2 className="w-4 h-4" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Admin Account</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <p className="font-mono">{credentials.admin.email}</p>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => copyToClipboard(credentials.admin.email, 'admin-email')}
                    >
                      {copiedField === 'admin-email' ? (
                        <CheckCircle2 className="w-4 h-4" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Password</p>
                      <p className="font-mono">{credentials.admin.password}</p>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => copyToClipboard(credentials.admin.password, 'admin-pass')}
                    >
                      {copiedField === 'admin-pass' ? (
                        <CheckCircle2 className="w-4 h-4" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Student Accounts</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {credentials.students.map((student, index) => (
                    <div key={index} className="space-y-2 pb-4 border-b last:border-0 last:pb-0">
                      <p className="font-medium">
                        {student.name} - {student.course} (Year {student.year})
                      </p>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">Email</p>
                          <p className="font-mono text-sm">{student.email}</p>
                        </div>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => copyToClipboard(student.email, `student-${index}-email`)}
                        >
                          {copiedField === `student-${index}-email` ? (
                            <CheckCircle2 className="w-4 h-4" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </Button>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">Password</p>
                          <p className="font-mono text-sm">{student.password}</p>
                        </div>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => copyToClipboard(student.password, `student-${index}-pass`)}
                        >
                          {copiedField === `student-${index}-pass` ? (
                            <CheckCircle2 className="w-4 h-4" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <div className="flex gap-4 pt-4">
                <Button onClick={() => navigate('/login')} className="flex-1">
                  Go to Login
                </Button>
                <Button onClick={() => navigate('/dashboard')} variant="outline" className="flex-1">
                  Go to Dashboard
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
