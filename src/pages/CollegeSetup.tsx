import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { storageService } from '@/services/storage';
import { toast } from 'sonner';
import { GraduationCap, Copy, Check, RefreshCw } from 'lucide-react';
import type { College, User } from '@/types';

export default function CollegeSetup() {
  const [collegeName, setCollegeName] = useState('');
  const [collegeCode, setCollegeCode] = useState('');
  const [adminName, setAdminName] = useState('');
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [generatedCode, setGeneratedCode] = useState('');
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();

  const generateCollegeCode = () => {
    return `CC${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
  };

  const handleGenerateCode = () => {
    const newCode = generateCollegeCode();
    setCollegeCode(newCode);
    toast.success('College code generated!');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Validate college code
      if (!collegeCode || collegeCode.trim().length < 4) {
        toast.error('Please enter or generate a valid college code (minimum 4 characters)');
        setIsLoading(false);
        return;
      }

      // Check if code already exists
      const finalCode = collegeCode.trim().toUpperCase();
      const existingCollege = storageService.getCollegeByCode(finalCode);
      if (existingCollege) {
        toast.error('This college code is already taken. Please use a different code.');
        setIsLoading(false);
        return;
      }

      // Check if email already exists
      const existingUser = storageService.getUserByEmail(adminEmail);
      if (existingUser) {
        toast.error('This email is already registered.');
        setIsLoading(false);
        return;
      }

      // Create college
      const college: College = {
        id: crypto.randomUUID(),
        name: collegeName,
        code: finalCode,
        adminPassword,
        createdAt: new Date().toISOString(),
      };
      storageService.addCollege(college);

      // Create admin user
      const adminUser: User = {
        id: crypto.randomUUID(),
        email: adminEmail,
        password: adminPassword,
        name: adminName,
        role: 'admin',
        collegeId: college.id,
        createdAt: new Date().toISOString(),
      };
      storageService.addUser(adminUser);

      setGeneratedCode(finalCode);
      toast.success('College setup successful!');
    } catch (error: any) {
      console.error('College setup error:', error);
      toast.error('Failed to setup college. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedCode);
    setCopied(true);
    toast.success('College code copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  if (generatedCode) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-secondary/30 p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="space-y-1 text-center">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                <GraduationCap className="w-10 h-10 text-primary-foreground" />
              </div>
            </div>
            <CardTitle className="text-2xl font-bold">College Setup Complete!</CardTitle>
            <CardDescription>Share this code with your students</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-secondary p-6 rounded-lg text-center">
              <p className="text-sm text-muted-foreground mb-2">College Code</p>
              <p className="text-3xl font-bold text-primary mb-4">{generatedCode}</p>
              <Button onClick={copyToClipboard} variant="outline" className="w-full">
                {copied ? (
                  <>
                    <Check className="w-4 h-4 mr-2" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 mr-2" />
                    Copy Code
                  </>
                )}
              </Button>
            </div>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>✓ Admin account created</p>
              <p>✓ College registered successfully</p>
              <p>✓ Students can now register using this code</p>
            </div>
            <Button onClick={() => navigate('/login')} className="w-full">
              Go to Login
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary/30 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1 text-center">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
              <GraduationCap className="w-10 h-10 text-primary-foreground" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold">College Setup</CardTitle>
          <CardDescription>Create your college account and get a unique code</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="collegeName">College Name</Label>
              <Input
                id="collegeName"
                placeholder="Enter college name"
                value={collegeName}
                onChange={(e) => setCollegeName(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="collegeCode">College Code *</Label>
              <div className="flex gap-2">
                <Input
                  id="collegeCode"
                  placeholder="Enter or generate a code"
                  value={collegeCode}
                  onChange={(e) => setCollegeCode(e.target.value.toUpperCase())}
                  required
                  minLength={4}
                  maxLength={20}
                  className="flex-1"
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleGenerateCode}
                  className="shrink-0"
                >
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Generate
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Students will use this code to register. You can enter your own or generate one.
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="adminName">Admin Name</Label>
              <Input
                id="adminName"
                placeholder="Enter your name"
                value={adminName}
                onChange={(e) => setAdminName(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="adminEmail">Admin Email</Label>
              <Input
                id="adminEmail"
                type="email"
                placeholder="admin@example.com"
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="adminPassword">Admin Password</Label>
              <Input
                id="adminPassword"
                type="password"
                placeholder="Create a secure password"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                required
                minLength={6}
              />
            </div>
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Setting up...' : 'Setup College'}
            </Button>
          </form>
          <div className="mt-6 text-center text-sm">
            <p className="text-muted-foreground">
              Already have an account?{' '}
              <Link to="/login" className="text-primary hover:underline">
                Sign In
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
