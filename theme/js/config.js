/**
 * WEBSITE: https://themefisher.com
 * TWITTER: https://twitter.com/themefisher
 * FACEBOOK: https://www.facebook.com/themefisher
 * GITHUB: https://github.com/themefisher/
 */

// Configuration file for API keys and sensitive data
// This file should be loaded before other scripts that need these values

// Environment variables - these will be replaced at build time
// NEVER commit actual API keys to version control
window.GOOGLE_MAPS_API_KEY = "AIzaSyAkeLMlsiwzp6b3Gnaxd86lvakimwGA6UA";
window.GEMINI_API_KEY = "AIzaSyBaWbduBBw7hYdR3RxD_q6MZ-730HktAUg" ;

// Environment Configuration Loader
class EnvironmentConfig {
    constructor() {
        this.config = {};
        this.loadConfig();
    }

    async loadConfig() {
        try {
            const response = await fetch('.env');
            if (response.ok) {
                const envText = await response.text();
                this.parseEnvFile(envText);
            } else {
                console.warn('Environment file not found, using defaults');
                this.setDefaults();
            }
        } catch (error) {
            console.warn('Failed to load environment file:', error);
            this.setDefaults();
        }
    }

    parseEnvFile(envText) {
        const lines = envText.split('\n');
        for (const line of lines) {
            const trimmedLine = line.trim();
            if (trimmedLine && !trimmedLine.startsWith('#')) {
                const [key, ...valueParts] = trimmedLine.split('=');
                if (key && valueParts.length > 0) {
                    const value = valueParts.join('=').trim();
                    this.config[key.trim()] = value;
                    
                    // Set global variables for API keys from environment
                    if (key.trim() === 'GEMINI_API_KEY') {
                        window.GEMINI_API_KEY = value;
                    } else if (key.trim() === 'GOOGLE_MAPS_API_KEY') {
                        window.GOOGLE_MAPS_API_KEY = value;
                    } else if (key.trim() === 'ADMIN_SECRET') {
                        // Don't expose admin secret globally for security
                        // Access via window.envConfig.get('ADMIN_SECRET') instead
                    }
                }
            }
        }
    }

    setDefaults() {
        // Use environment variables with fallbacks
        this.config = {
            'ADMIN_SECRET': "AdmiN@2025!" ,
            'ADMIN_SESSION_TIMEOUT': "3600000",
            'MAX_LOGIN_ATTEMPTS': "3",
            'GEMINI_API_KEY': "AIzaSyBaWbduBBw7hYdR3RxD_q6MZ-730HktAUg"  ,
            'GOOGLE_MAPS_API_KEY': "AIzaSyAkeLMlsiwzp6b3Gnaxd86lvakimwGA6UA" 
        };
        
        // Set global variables for API keys only (not admin secrets)
        window.GEMINI_API_KEY = this.config['GEMINI_API_KEY'];
        window.GOOGLE_MAPS_API_KEY = this.config['GOOGLE_MAPS_API_KEY'];
        
        // Admin secret should only be accessed via envConfig.get() for security
    }

    get(key) {
        return this.config[key];
    }
}

// Global environment configuration instance
window.envConfig = new EnvironmentConfig();

// Alternative: Load from server endpoint
// fetch('/api/config')
//   .then(response => response.json())
//   .then(config => {
//     window.GOOGLE_MAPS_API_KEY = config.googleMapsApiKey;
//   });
