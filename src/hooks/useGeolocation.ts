import { useState, useEffect, useCallback } from 'react';

// LBS College of Engineering, Kasaragod campus locations with coordinates
export const CAMPUS_LOCATIONS = {
    mainGate: {
        name: 'Main Gate',
        nameML: 'പ്രധാന ഗേറ്റ്',
        lat: 12.4892,
        lng: 74.9845,
        description: 'Main entrance of LBS College',
        mapsUrl: 'https://www.google.com/maps?q=12.4892,74.9845'
    },
    adminBlock: {
        name: 'Administrative Block',
        nameML: 'അഡ്മിനിസ്ട്രേറ്റീവ് ബ്ലോക്ക്',
        lat: 12.4895,
        lng: 74.9850,
        description: 'Principal office and administration',
        mapsUrl: 'https://www.google.com/maps?q=12.4895,74.9850'
    },
    library: {
        name: 'Central Library',
        nameML: 'സെൻട്രൽ ലൈബ്രറി',
        lat: 12.4898,
        lng: 74.9855,
        description: 'Main library with study areas',
        mapsUrl: 'https://www.google.com/maps?q=12.4898,74.9855'
    },
    cseDept: {
        name: 'CSE Department',
        nameML: 'കമ്പ്യൂട്ടർ സയൻസ് വിഭാഗം',
        lat: 12.4900,
        lng: 74.9860,
        description: 'Computer Science and Engineering Department',
        mapsUrl: 'https://www.google.com/maps?q=12.4900,74.9860'
    },
    eceDept: {
        name: 'ECE Department',
        nameML: 'ഇലക്ട്രോണിക്സ് വിഭാഗം',
        lat: 12.4902,
        lng: 74.9858,
        description: 'Electronics and Communication Engineering Department',
        mapsUrl: 'https://www.google.com/maps?q=12.4902,74.9858'
    },
    eeDept: {
        name: 'EEE Department',
        nameML: 'ഇലക്ട്രിക്കൽ വിഭാഗം',
        lat: 12.4904,
        lng: 74.9862,
        description: 'Electrical and Electronics Engineering Department',
        mapsUrl: 'https://www.google.com/maps?q=12.4904,74.9862'
    },
    meDept: {
        name: 'Mechanical Department',
        nameML: 'മെക്കാനിക്കൽ വിഭാഗം',
        lat: 12.4906,
        lng: 74.9865,
        description: 'Mechanical Engineering Department',
        mapsUrl: 'https://www.google.com/maps?q=12.4906,74.9865'
    },
    civilDept: {
        name: 'Civil Department',
        nameML: 'സിവിൽ വിഭാഗം',
        lat: 12.4908,
        lng: 74.9868,
        description: 'Civil Engineering Department',
        mapsUrl: 'https://www.google.com/maps?q=12.4908,74.9868'
    },
    mcaDept: {
        name: 'MCA Department',
        nameML: 'എംസിഎ വിഭാഗം',
        lat: 12.4901,
        lng: 74.9863,
        description: 'Master of Computer Applications Department',
        mapsUrl: 'https://www.google.com/maps?q=12.4901,74.9863'
    },
    canteen: {
        name: 'Canteen',
        nameML: 'കാന്റീൻ',
        lat: 12.4890,
        lng: 74.9852,
        description: 'College canteen',
        mapsUrl: 'https://www.google.com/maps?q=12.4890,74.9852'
    },
    boysHostel: {
        name: "Boys' Hostel",
        nameML: 'ബോയ്സ് ഹോസ്റ്റൽ',
        lat: 12.4885,
        lng: 74.9840,
        description: 'Boys hostel accommodation',
        mapsUrl: 'https://www.google.com/maps?q=12.4885,74.9840'
    },
    girlsHostel: {
        name: "Girls' Hostel",
        nameML: 'ഗേൾസ് ഹോസ്റ്റൽ',
        lat: 12.4888,
        lng: 74.9835,
        description: 'Girls hostel accommodation',
        mapsUrl: 'https://www.google.com/maps?q=12.4888,74.9835'
    },
    auditorium: {
        name: 'Auditorium',
        nameML: 'ഓഡിറ്റോറിയം',
        lat: 12.4896,
        lng: 74.9848,
        description: 'College auditorium for events',
        mapsUrl: 'https://www.google.com/maps?q=12.4896,74.9848'
    },
    sportsGround: {
        name: 'Sports Ground',
        nameML: 'സ്പോർട്സ് ഗ്രൗണ്ട്',
        lat: 12.4910,
        lng: 74.9870,
        description: 'Sports and athletics ground',
        mapsUrl: 'https://www.google.com/maps?q=12.4910,74.9870'
    },
    workshop: {
        name: 'Central Workshop',
        nameML: 'സെൻട്രൽ വർക്ക്ഷോപ്പ്',
        lat: 12.4907,
        lng: 74.9856,
        description: 'Central workshop for practical training',
        mapsUrl: 'https://www.google.com/maps?q=12.4907,74.9856'
    },
    seminarHall: {
        name: 'Seminar Hall',
        nameML: 'സെമിനാർ ഹാൾ',
        lat: 12.4899,
        lng: 74.9853,
        description: 'Seminar hall for presentations',
        mapsUrl: 'https://www.google.com/maps?q=12.4899,74.9853'
    },
    parking: {
        name: 'Parking Area',
        nameML: 'പാർക്കിംഗ് ഏരിയ',
        lat: 12.4891,
        lng: 74.9843,
        description: 'Vehicle parking area',
        mapsUrl: 'https://www.google.com/maps?q=12.4891,74.9843'
    }
} as const;

export type LocationKey = keyof typeof CAMPUS_LOCATIONS;

interface GeolocationState {
    latitude: number | null;
    longitude: number | null;
    error: string | null;
    loading: boolean;
}

// Haversine formula to calculate distance between two points
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const R = 6371e3; // Earth's radius in meters
    const φ1 = (lat1 * Math.PI) / 180;
    const φ2 = (lat2 * Math.PI) / 180;
    const Δφ = ((lat2 - lat1) * Math.PI) / 180;
    const Δλ = ((lon2 - lon1) * Math.PI) / 180;

    const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
        Math.cos(φ1) * Math.cos(φ2) *
        Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;
}

// Calculate cardinal direction
function getDirection(lat1: number, lon1: number, lat2: number, lon2: number): string {
    const dLon = lon2 - lon1;
    const dLat = lat2 - lat1;
    const angle = Math.atan2(dLon, dLat) * (180 / Math.PI);

    const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    const index = Math.round(((angle + 360) % 360) / 45) % 8;
    return directions[index];
}

export function useGeolocation() {
    const [state, setState] = useState<GeolocationState>({
        latitude: null,
        longitude: null,
        error: null,
        loading: false,
    });

    const requestLocation = useCallback(() => {
        if (!navigator.geolocation) {
            setState(prev => ({
                ...prev,
                error: 'Geolocation is not supported by your browser',
                loading: false,
            }));
            return;
        }

        setState(prev => ({ ...prev, loading: true, error: null }));

        navigator.geolocation.getCurrentPosition(
            (position) => {
                setState({
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude,
                    error: null,
                    loading: false,
                });
            },
            (error) => {
                let errorMessage = 'Unable to get your location';
                switch (error.code) {
                    case error.PERMISSION_DENIED:
                        errorMessage = 'Location permission denied';
                        break;
                    case error.POSITION_UNAVAILABLE:
                        errorMessage = 'Location information unavailable';
                        break;
                    case error.TIMEOUT:
                        errorMessage = 'Location request timed out';
                        break;
                }
                setState(prev => ({
                    ...prev,
                    error: errorMessage,
                    loading: false,
                }));
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 60000,
            }
        );
    }, []);

    const getDistanceToLocation = useCallback((locationKey: LocationKey): number | null => {
        if (state.latitude === null || state.longitude === null) return null;
        const location = CAMPUS_LOCATIONS[locationKey];
        return calculateDistance(state.latitude, state.longitude, location.lat, location.lng);
    }, [state.latitude, state.longitude]);

    const getDirectionToLocation = useCallback((locationKey: LocationKey): string | null => {
        if (state.latitude === null || state.longitude === null) return null;
        const location = CAMPUS_LOCATIONS[locationKey];
        return getDirection(state.latitude, state.longitude, location.lat, location.lng);
    }, [state.latitude, state.longitude]);

    const getNearestLocation = useCallback(() => {
        if (state.latitude === null || state.longitude === null) return null;

        let nearest: { key: LocationKey; distance: number } | null = null;

        for (const [key, location] of Object.entries(CAMPUS_LOCATIONS)) {
            const distance = calculateDistance(
                state.latitude,
                state.longitude,
                location.lat,
                location.lng
            );
            if (!nearest || distance < nearest.distance) {
                nearest = { key: key as LocationKey, distance };
            }
        }

        return nearest;
    }, [state.latitude, state.longitude]);

    const formatDistance = useCallback((meters: number): string => {
        if (meters < 1000) {
            return `${Math.round(meters)} meters`;
        }
        return `${(meters / 1000).toFixed(1)} km`;
    }, []);

    useEffect(() => {
        // Auto-request location on mount
        requestLocation();
    }, [requestLocation]);

    return {
        ...state,
        requestLocation,
        getDistanceToLocation,
        getDirectionToLocation,
        getNearestLocation,
        formatDistance,
        locations: CAMPUS_LOCATIONS,
    };
}
