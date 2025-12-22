import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { getCollegeByCode, getCoursesByCollege, getUserByEmail, createUser } from '@/db/api';
import type { Course } from '@/types';
import { toast } from 'sonner';
import { GraduationCap } from 'lucide-react';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [collegeCode, setCollegeCode] = useState('');
  const [course, setCourse] = useState('');
  const [year, setYear] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [courses, setCourses] = useState<Course[]>([]);
  const [collegeId, setCollegeId] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const loadCourses = async () => {
      if (collegeCode.length >= 3) {
        try {
          const college = await getCollegeByCode(collegeCode);
          if (college) {
            setCollegeId(college.id);
            const collegeCourses = await getCoursesByCollege(college.id);
            setCourses(collegeCourses);
          } else {
            setCollegeId('');
            setCourses([]);
          }
        } catch (error) {
          console.error('Failed to load courses:', error);
          setCollegeId('');
          setCourses([]);
        }
      } else {
        setCollegeId('');
        setCourses([]);
      }
    };
    loadCourses();
  }, [collegeCode]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const college = await getCollegeByCode(collegeCode);
      if (!college) {
        toast.error('Invalid college code');
        setIsLoading(false);
        return;
      }

      const existingUser = await getUserByEmail(email);
      if (existingUser) {
        toast.error('Email already registered');
        setIsLoading(false);
        return;
      }

      if (!password || password.length < 6) {
        toast.error('Password must be at least 6 characters');
        setIsLoading(false);
        return;
      }

      await createUser({
        email,
        password,
        name,
        role: 'student',
        collegeId: college.id,
        course,
        year,
      });

      toast.success('Registration successful! You can now login.');
      navigate('/login');
    } catch (error: any) {
      console.error('Registration error:', error);
      
      // Show detailed error message
      let errorMessage = 'Registration failed';
      if (error?.message) {
        errorMessage = error.message;
      } else if (error?.error_description) {
        errorMessage = error.error_description;
      } else if (typeof error === 'string') {
        errorMessage = error;
      }
      
      toast.error(errorMessage, {
        duration: 5000,
        description: 'Please check the console for more details'
      });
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
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password (min 6 characters)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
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
