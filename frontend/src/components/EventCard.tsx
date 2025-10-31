import { Calendar, MapPin, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Event } from '@/types';

interface EventCardProps {
  event: Event;
  isRegistered?: boolean;
  onRegister: (eventId: string) => void;
}

export default function EventCard({ event, isRegistered, onRegister }: EventCardProps) {
  return (
    <Card className="shadow-card hover:shadow-lg transition-all duration-300 animate-fade-in">
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-xl font-poppins">{event.title}</CardTitle>
          <Badge variant={event.type === 'campus' ? 'default' : 'secondary'} className="shrink-0">
            <Tag className="h-3 w-3 mr-1" />
            {event.type === 'campus' ? 'Campus' : 'Outside'}
          </Badge>
        </div>
        <CardDescription className="mt-2">{event.description}</CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-2">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4" />
          <span>{new Date(event.date).toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}</span>
        </div>
        
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4" />
          <span>{event.location}</span>
        </div>
      </CardContent>
      
      <CardFooter>
        <Button
          onClick={() => onRegister(event.id)}
          disabled={isRegistered}
          className="w-full"
          variant={isRegistered ? 'outline' : 'default'}
        >
          {isRegistered ? 'Already Registered' : 'Register Now'}
        </Button>
      </CardFooter>
    </Card>
  );
}
