import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const UTM_STORAGE_KEY = 'utm_parameters';

export interface UtmParams {
    utm_source?: string | null;
    utm_medium?: string | null;
    utm_campaign?: string | null;
    utm_content?: string | null;
    utm_term?: string | null;
    src?: string | null;
    sck?: string | null;
}

export const useUtmTracking = () => {
    const location = useLocation();

    useEffect(() => {
        const searchParams = new URLSearchParams(location.search);
        const newUtms: UtmParams = {};
        let hasUtms = false;

        // List of parameters to track
        const paramsToTrack = [
            'utm_source',
            'utm_medium',
            'utm_campaign',
            'utm_content',
            'utm_term',
            'src',
            'sck'
        ];

        paramsToTrack.forEach(param => {
            const value = searchParams.get(param);
            if (value) {
                newUtms[param as keyof UtmParams] = value;
                hasUtms = true;
            }
        });

        if (hasUtms) {
            // Merge with existing UTMs (prioritizing new ones)
            const existingUtms = JSON.parse(localStorage.getItem(UTM_STORAGE_KEY) || '{}');
            const mergedUtms = { ...existingUtms, ...newUtms };
            localStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(mergedUtms));
            console.log('UTMs captured and updated:', mergedUtms);
        }
    }, [location]);

    const getUtms = (): UtmParams => {
        try {
            return JSON.parse(localStorage.getItem(UTM_STORAGE_KEY) || '{}');
        } catch (e) {
            return {};
        }
    };

    return { getUtms };
};
