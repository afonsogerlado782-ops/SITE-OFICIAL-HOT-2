
export interface UtmParams {
    src: string | null;
    sck: string | null;
    utm_source: string | null;
    utm_campaign: string | null;
    utm_medium: string | null;
    utm_content: string | null;
    utm_term: string | null;
}

export const getUtmParams = (): UtmParams => {
    const urlParams = new URLSearchParams(window.location.search);

    return {
        src: urlParams.get('src'),
        sck: urlParams.get('sck'),
        utm_source: urlParams.get('utm_source'),
        utm_campaign: urlParams.get('utm_campaign'),
        utm_medium: urlParams.get('utm_medium'),
        utm_content: urlParams.get('utm_content'),
        utm_term: urlParams.get('utm_term'),
    };
};
