import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '@/components/Layout';
import EventCard from '@/components/EventCard';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { getCurrentUser, getEvents, addRegistration, isUserRegistered } from '@/lib/storage';

export default function Events() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const user = getCurrentUser();
  const [registeredEvents, setRegisteredEvents] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (!user) {
      navigate('/auth');
      return;
    }

    const events = getEvents();
    const registered = new Set<string>();
    events.forEach(event => {
      if (isUserRegistered(user.id, event.id)) {
        registered.add(event.id);
      }
    });
    setRegisteredEvents(registered);
  }, [user, navigate]);

  if (!user) return null;

  const events = getEvents();
  const campusEvents = events.filter(e => e.type === 'campus');
  const outsideEvents = events.filter(e => e.type === 'outside');

  const handleRegister = (eventId: string) => {
    if (isUserRegistered(user.id, eventId)) {
      toast({
        title: 'Already Registered',
        description: 'You are already registered for this event',
        variant: 'destructive',
      });
      return;
    }

    const success = addRegistration(user.id, eventId);
    
    if (success) {
      setRegisteredEvents(new Set(registeredEvents).add(eventId));
      const event = events.find(e => e.id === eventId);
      toast({
        title: 'Registration Successful!',
        description: `You have successfully registered for ${event?.title}`,
      });
    }
  };

  return (
    <Layout>
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="text-center space-y-2 animate-fade-in">
          <h1 className="text-3xl font-bold font-poppins text-primary">Events</h1>
          <p className="text-muted-foreground">
            Discover and register for exciting events at LIET
          </p>
        </div>

        <Tabs defaultValue="campus" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2">
            <TabsTrigger value="campus">Campus Events</TabsTrigger>
            <TabsTrigger value="outside">Outside Events</TabsTrigger>
          </TabsList>

          <TabsContent value="campus" className="mt-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {campusEvents.length > 0 ? (
                campusEvents.map((event) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    isRegistered={registeredEvents.has(event.id)}
                    onRegister={handleRegister}
                  />
                ))
              ) : (
                <div className="col-span-full text-center py-12 text-muted-foreground">
                  No campus events available at the moment
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="outside" className="mt-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {outsideEvents.length > 0 ? (
                outsideEvents.map((event) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    isRegistered={registeredEvents.has(event.id)}
                    onRegister={handleRegister}
                  />
                ))
              ) : (
                <div className="col-span-full text-center py-12 text-muted-foreground">
                  No outside events available at the moment
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}
