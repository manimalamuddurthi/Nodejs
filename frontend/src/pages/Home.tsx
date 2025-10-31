import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Calendar, Users, TrendingUp } from 'lucide-react';
import Layout from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { getCurrentUser } from '@/lib/storage';
import lietLogo from '@/assets/liet-logo.png';

export default function Home() {
  const navigate = useNavigate();
  const user = getCurrentUser();

  useEffect(() => {
    if (!user) {
      navigate('/auth');
    }
  }, [user, navigate]);

  if (!user) return null;

  const features = [
    {
      icon: Calendar,
      title: 'Campus Events',
      description: 'Discover and register for exciting campus events',
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Connect with fellow students and faculty',
    },
    {
      icon: TrendingUp,
      title: 'Track Progress',
      description: 'Monitor your event participation and achievements',
    },
  ];

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-4 animate-fade-in">
          <div className="flex justify-center mb-6">
            <img src={lietLogo} alt="LIET Logo" className="h-32 w-32" />
          </div>
          
          <h1 className="text-4xl font-bold font-poppins text-primary">
            Welcome back, {user.name}!
          </h1>
          
          <p className="text-xl text-muted-foreground">
            {user.role} • {user.department}
          </p>
          
          <p className="text-lg text-foreground max-w-2xl mx-auto">
            Explore upcoming events, manage your registrations, and stay connected with the LIET community.
          </p>

          <div className="pt-4">
            <Button
              size="lg"
              onClick={() => navigate('/events')}
              className="gap-2 text-lg px-8"
            >
              Explore Events
              <ArrowRight className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 pt-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="shadow-card hover:shadow-lg transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6 text-center space-y-3">
                  <div className="flex justify-center">
                    <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold font-poppins">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </Layout>
  );
}
