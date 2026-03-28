import type { RankedLocation } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { MapPin, HelpCircle, TrendingUp, Lightbulb } from 'lucide-react'; // Added Lightbulb

interface LocationCardProps {
  location: RankedLocation;
}

const getIconForLocation = (name: string) => {
  const lowerName = name.toLowerCase();
  if (lowerName.includes('garage')) return <MapPin className="h-5 w-5 text-primary" />;
  if (lowerName.includes('attic')) return <TrendingUp className="h-5 w-5 text-primary" />;
  if (lowerName.includes('kitchen')) return <Lightbulb className="h-5 w-5 text-primary" />;
  if (lowerName.includes('office') || lowerName.includes('desk')) return <MapPin className="h-5 w-5 text-primary" />; // Re-using MapPin
  return <HelpCircle className="h-5 w-5 text-muted-foreground" />; // Default icon
};


export function LocationCard({ location }: LocationCardProps) {
  const likelihoodPercentage = Math.round(location.likelihood * 100);

  return (
    <Card className="w-full shadow-md hover:shadow-lg transition-shadow duration-200 ease-in-out">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="font-headline text-xl flex items-center gap-2">
            {getIconForLocation(location.name)}
            {location.name}
          </CardTitle>
          <span className={`text-lg font-semibold ${likelihoodPercentage > 60 ? 'text-green-600' : likelihoodPercentage > 30 ? 'text-yellow-600' : 'text-red-600'}`}>
            {likelihoodPercentage}%
          </span>
        </div>
        <CardDescription className="pt-1">{location.description}</CardDescription>
      </CardHeader>
      <CardContent className="pb-4">
        <Progress value={likelihoodPercentage} aria-label={`Likelihood: ${likelihoodPercentage}%`} className="h-3" />
        {location.reason && (
          <p className="text-sm text-muted-foreground mt-3">
            <Lightbulb className="inline-block mr-1.5 h-4 w-4" />
            Reason: {location.reason}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
