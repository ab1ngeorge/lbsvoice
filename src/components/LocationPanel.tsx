import { MapPin, Navigation, ExternalLink, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useGeolocation, CAMPUS_LOCATIONS, type LocationKey } from '@/hooks/useGeolocation';
import { cn } from '@/lib/utils';

interface LocationPanelProps {
    isOpen: boolean;
    onClose: () => void;
    onSelectLocation?: (location: string) => void;
}

export function LocationPanel({ isOpen, onClose, onSelectLocation }: LocationPanelProps) {
    const {
        latitude,
        longitude,
        loading,
        error,
        requestLocation,
        getDistanceToLocation,
        getDirectionToLocation,
        formatDistance
    } = useGeolocation();

    if (!isOpen) return null;

    const locationEntries = Object.entries(CAMPUS_LOCATIONS) as [LocationKey, typeof CAMPUS_LOCATIONS[LocationKey]][];

    return (
        <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm" onClick={onClose}>
            <Card
                className="fixed bottom-0 left-0 right-0 max-h-[70vh] rounded-t-xl rounded-b-none border-b-0 animate-in slide-in-from-bottom"
                onClick={(e) => e.stopPropagation()}
            >
                <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                        <CardTitle className="flex items-center gap-2 text-lg">
                            <MapPin className="h-5 w-5 text-primary" />
                            Campus Locations
                        </CardTitle>
                        <Button variant="ghost" size="sm" onClick={onClose}>
                            Close
                        </Button>
                    </div>

                    {/* Location status */}
                    <div className="text-sm text-muted-foreground">
                        {loading && (
                            <span className="flex items-center gap-2">
                                <Loader2 className="h-4 w-4 animate-spin" />
                                Getting your location...
                            </span>
                        )}
                        {error && (
                            <Button variant="link" size="sm" className="p-0 h-auto" onClick={requestLocation}>
                                {error}. Tap to retry.
                            </Button>
                        )}
                        {latitude && longitude && !loading && (
                            <span className="text-green-600 dark:text-green-400">
                                Location enabled - showing distances
                            </span>
                        )}
                    </div>
                </CardHeader>

                <CardContent className="p-0">
                    <ScrollArea className="h-[50vh]">
                        <div className="grid gap-2 p-4 pt-2">
                            {locationEntries.map(([key, location]) => {
                                const distance = getDistanceToLocation(key);
                                const direction = getDirectionToLocation(key);

                                return (
                                    <div
                                        key={key}
                                        className={cn(
                                            "flex items-center justify-between p-3 rounded-lg border",
                                            "hover:bg-muted/50 transition-colors cursor-pointer"
                                        )}
                                        onClick={() => onSelectLocation?.(location.name)}
                                    >
                                        <div className="flex-1">
                                            <h4 className="font-medium text-sm">{location.name}</h4>
                                            <p className="text-xs text-muted-foreground">{location.description}</p>
                                            {distance !== null && (
                                                <p className="text-xs text-primary mt-1 flex items-center gap-1">
                                                    <Navigation className="h-3 w-3" />
                                                    {formatDistance(distance)} {direction}
                                                </p>
                                            )}
                                        </div>

                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="shrink-0"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                window.open(location.mapsUrl, '_blank');
                                            }}
                                        >
                                            <ExternalLink className="h-4 w-4" />
                                        </Button>
                                    </div>
                                );
                            })}
                        </div>
                    </ScrollArea>
                </CardContent>
            </Card>
        </div>
    );
}
