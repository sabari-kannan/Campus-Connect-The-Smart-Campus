import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { storageService } from '@/services/storage';
import type { User, Course } from '@/types';
import { toast } from 'sonner';
import { GraduationCap } from 'lucide-react';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [collegeCode, setCollegeCode] = useState('');
  const [course, setCourse] = useState('');
  const [year, setYear] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [courses, setCourses] = useState<Course[]>([]);
  const [collegeId, setCollegeId] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (collegeCode.length >= 3) {
      const college = storageService.getCollegeByCode(collegeCode);
      if (college) {
        setCollegeId(college.id);
        const collegeCourses = storageService.getCoursesByCollege(college.id);
        setCourses(collegeCourses);
      } else {
        setCollegeId('');
        setCourses([]);
      }
    } else {
      setCollegeId('');
      setCourses([]);
    }
  }, [collegeCode]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const college = storageService.getCollegeByCode(collegeCode);
      if (!college) {
        toast.error('Invalid college code');
        setIsLoading(false);
        return;
      }

      const existingUser = storageService.getUserByEmail(email);
      if (existingUser) {
        toast.error('Email already registered');
        setIsLoading(false);
        return;
      }

      const newUser: User = {
        id: `user_${Date.now()}`,
        email,
        password: 'student123',
        name,
        role: 'student',
        collegeId: college.id,
        course,
        year,
        createdAt: new Date().toISOString(),
      };

      storageService.addUser(newUser);
      toast.success('Registration successful! You can now login with password: student123');
      navigate('/login');
    } catch (error) {
      toast.error('Registration failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary/30 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1 text-center">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
              <GraduationCap className="w-10 h-10 text-primary-foreground" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold">Student Registration</CardTitle>
          <CardDescription>Create your student account</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="collegeCode">College Code</Label>
              <Input
                id="collegeCode"
                placeholder="Enter your college code"
                value={collegeCode}
                onChange={(e) => setCollegeCode(e.target.value.toUpperCase())}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="your.email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="course">Course</Label>
              <Select value={course} onValueChange={setCourse} required disabled={courses.length === 0}>
                <SelectTrigger>
                  <SelectValue placeholder={courses.length === 0 ? "Enter college code first" : "Select your course"} />
                </SelectTrigger>
                <SelectContent>
                  {courses.map((c) => (
                    <SelectItem key={c.id} value={c.name}>
                      {c.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {courses.length > 0 && (
                <p className="text-xs text-muted-foreground">
                  {courses.length} {courses.length === 1 ? 'course' : 'courses'} available
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="year">Academic Year</Label>
              <Select value={year} onValueChange={setYear} required>
                <SelectTrigger>
                  <SelectValue placeholder="Select year" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">First Year</SelectItem>
                  <SelectItem value="2">Second Year</SelectItem>
                  <SelectItem value="3">Third Year</SelectItem>
                  <SelectItem value="4">Fourth Year</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Registering...' : 'Register'}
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
