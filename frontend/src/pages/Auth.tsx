import { useState, FormEvent, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { User, UserRole, Department } from '@/types';
import { getUsers, addUser, setCurrentUser, getCurrentUser, initializeStorage } from '@/lib/storage';
import lietLogo from '@/assets/liet-logo.png';

export default function Auth() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    initializeStorage();
    const currentUser = getCurrentUser();
    if (currentUser) {
      navigate('/home');
    }
  }, [navigate]);

  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
  });

  const [signupData, setSignupData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'Student' as UserRole,
    department: '' as Department,
  });

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePassword = (password: string) => {
    return password.length >= 6;
  };

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    if (!validateEmail(loginData.email)) {
      toast({
        title: 'Invalid Email',
        description: 'Please enter a valid email address',
        variant: 'destructive',
      });
      setIsLoading(false);
      return;
    }

    const users = getUsers();
    const user = users.find(
      (u) => u.email === loginData.email && u.password === loginData.password
    );

    setTimeout(() => {
      if (user) {
        setCurrentUser(user);
        toast({
          title: 'Login Successful',
          description: `Welcome back, ${user.name}!`,
        });
        navigate('/home');
      } else {
        toast({
          title: 'Login Failed',
          description: 'Invalid email or password',
          variant: 'destructive',
        });
      }
      setIsLoading(false);
    }, 500);
  };

  const handleSignup = (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    if (!signupData.name.trim()) {
      toast({
        title: 'Validation Error',
        description: 'Please enter your name',
        variant: 'destructive',
      });
      setIsLoading(false);
      return;
    }

    if (!validateEmail(signupData.email)) {
      toast({
        title: 'Invalid Email',
        description: 'Please enter a valid email address',
        variant: 'destructive',
      });
      setIsLoading(false);
      return;
    }

    if (!validatePassword(signupData.password)) {
      toast({
        title: 'Weak Password',
        description: 'Password must be at least 6 characters long',
        variant: 'destructive',
      });
      setIsLoading(false);
      return;
    }

    if (!signupData.department) {
      toast({
        title: 'Validation Error',
        description: 'Please select your department',
        variant: 'destructive',
      });
      setIsLoading(false);
      return;
    }

    const users = getUsers();
    const existingUser = users.find((u) => u.email === signupData.email);

    setTimeout(() => {
      if (existingUser) {
        toast({
          title: 'Signup Failed',
          description: 'An account with this email already exists',
          variant: 'destructive',
        });
      } else {
        const newUser: User = {
          id: Date.now().toString(),
          ...signupData,
        };
        addUser(newUser);
        setCurrentUser(newUser);
        toast({
          title: 'Signup Successful',
          description: `Welcome to LIET Event Management, ${newUser.name}!`,
        });
        navigate('/home');
      }
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-primary flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-2xl animate-fade-in">
        <CardHeader className="text-center space-y-4">
          <div className="flex justify-center">
            <img src={lietLogo} alt="LIET Logo" className="h-20 w-20" />
          </div>
          <div>
            <CardTitle className="text-2xl font-poppins font-bold">
              Lendi Institute of Engineering and Technology
            </CardTitle>
            <CardDescription className="mt-2">
              Event Management System
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent>
          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="login">Login</TabsTrigger>
              <TabsTrigger value="signup">Sign Up</TabsTrigger>
            </TabsList>

            <TabsContent value="login">
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="login-email">Email</Label>
                  <Input
                    id="login-email"
                    type="email"
                    placeholder="your.email@liet.edu"
                    value={loginData.email}
                    onChange={(e) =>
                      setLoginData({ ...loginData, email: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="login-password">Password</Label>
                  <Input
                    id="login-password"
                    type="password"
                    placeholder="Enter your password"
                    value={loginData.password}
                    onChange={(e) =>
                      setLoginData({ ...loginData, password: e.target.value })
                    }
                    required
                  />
                </div>

                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? 'Logging in...' : 'Login'}
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="signup">
              <form onSubmit={handleSignup} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="signup-name">Full Name</Label>
                  <Input
                    id="signup-name"
                    type="text"
                    placeholder="John Doe"
                    value={signupData.name}
                    onChange={(e) =>
                      setSignupData({ ...signupData, name: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="signup-email">Email</Label>
                  <Input
                    id="signup-email"
                    type="email"
                    placeholder="your.email@liet.edu"
                    value={signupData.email}
                    onChange={(e) =>
                      setSignupData({ ...signupData, email: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="signup-password">Password</Label>
                  <Input
                    id="signup-password"
                    type="password"
                    placeholder="At least 6 characters"
                    value={signupData.password}
                    onChange={(e) =>
                      setSignupData({ ...signupData, password: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label>Role</Label>
                  <RadioGroup
                    value={signupData.role}
                    onValueChange={(value) =>
                      setSignupData({ ...signupData, role: value as UserRole })
                    }
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="Student" id="student" />
                      <Label htmlFor="student" className="font-normal cursor-pointer">
                        Student
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="Faculty" id="faculty" />
                      <Label htmlFor="faculty" className="font-normal cursor-pointer">
                        Faculty
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="signup-department">Department</Label>
                  <Select
                    value={signupData.department}
                    onValueChange={(value) =>
                      setSignupData({ ...signupData, department: value as Department })
                    }
                  >
                    <SelectTrigger id="signup-department">
                      <SelectValue placeholder="Select your department" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="CSE(AIML)">CSE (AI & ML)</SelectItem>
                      <SelectItem value="CSE">CSE</SelectItem>
                      <SelectItem value="CSIT">CSIT</SelectItem>
                      <SelectItem value="CSSE">CSSE</SelectItem>
                      <SelectItem value="ECE">ECE</SelectItem>
                      <SelectItem value="EEE">EEE</SelectItem>
                      <SelectItem value="MECH">MECH</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? 'Creating Account...' : 'Sign Up'}
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
