class NetworkUtils {
    constructor(apiUrl) {
        this.apiUrl = apiUrl;
    }

    async testConnectivity() {
        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 2000);
            
            const response = await fetch(`${this.apiUrl}/health`, {
                method: 'GET',
                mode: 'cors',
                credentials: 'include',
                signal: controller.signal
            });
            
            clearTimeout(timeoutId);
            return { connected: true, method: 'direct' };
        } catch (error) {
            return { connected: false, error: error.message };
        }
    }

    async universalFetch(endpoint, options = {}) {
        const url = `${this.apiUrl}${endpoint}`;
        return fetch(url, {
            mode: 'cors',
            credentials: 'include',
            ...options
        });
    }
}