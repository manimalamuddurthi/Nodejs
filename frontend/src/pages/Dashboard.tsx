import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, CheckCircle, TrendingUp, Clock } from 'lucide-react';
import Layout from '@/components/Layout';
import StatsCard from '@/components/StatsCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { getCurrentUser, getUserRegistrations, getEvents } from '@/lib/storage';

export default function Dashboard() {
  const navigate = useNavigate();
  const user = getCurrentUser();

  useEffect(() => {
    if (!user) {
      navigate('/auth');
    }
  }, [user, navigate]);

  if (!user) return null;

  const registeredEvents = getUserRegistrations(user.id);
  const allEvents = getEvents();
  const upcomingEvents = registeredEvents.filter(
    event => new Date(event.date) > new Date()
  ).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const eventsPosted = user.role === 'Faculty' 
    ? allEvents.filter(e => e.postedBy === user.id).length 
    : 0;

  const stats = [
    {
      title: 'Events Participated',
      value: registeredEvents.length,
      icon: <CheckCircle className="h-6 w-6" />,
      description: 'Total registered events',
    },
    {
      title: 'Upcoming Events',
      value: upcomingEvents.length,
      icon: <Clock className="h-6 w-6" />,
      description: 'Events you registered for',
    },
  ];

  if (user.role === 'Faculty') {
    stats.push({
      title: 'Events Posted',
      value: eventsPosted,
      icon: <TrendingUp className="h-6 w-6" />,
      description: 'Events created by you',
    });
  }

  return (
    <Layout>
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="animate-fade-in">
          <h1 className="text-3xl font-bold font-poppins text-primary">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Track your event participation and activities
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <StatsCard key={index} {...stat} />
          ))}
        </div>

        <Card className="shadow-card animate-slide-up">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-poppins">
              <Calendar className="h-5 w-5 text-primary" />
              Upcoming Registered Events
            </CardTitle>
          </CardHeader>
          <CardContent>
            {upcomingEvents.length > 0 ? (
              <div className="space-y-4">
                {upcomingEvents.map((event) => (
                  <div
                    key={event.id}
                    className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground">{event.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {new Date(event.date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                        {' • '}
                        {event.location}
                      </p>
                    </div>
                    <Badge variant={event.type === 'campus' ? 'default' : 'secondary'}>
                      {event.type === 'campus' ? 'Campus' : 'Outside'}
                    </Badge>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <Calendar className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>No upcoming events registered</p>
                <p className="text-sm mt-1">Visit the Events page to register for events</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
