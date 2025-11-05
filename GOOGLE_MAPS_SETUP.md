# Google Maps API Setup

## Security Notice
The Google Maps API key has been moved from the HTML to a configuration file for better security.

## Setup Instructions

1. **Copy the environment example file:**
   ```
   cp .env.example .env
   ```

2. **Add your Google Maps API key:**
   - Edit `.env` file
   - Replace `your_google_maps_api_key_here` with your actual API key

3. **Update the config file:**
   - Edit `source/js/config.js`
   - Replace `YOUR_GOOGLE_MAPS_API_KEY_HERE` with your actual API key
   - Or implement server-side loading (recommended for production)

## Production Recommendations

For production environments, consider:

1. **Server-side proxy**: Create an endpoint that serves the API key
2. **Domain restrictions**: Configure your Google Maps API key to only work on your domain
3. **API restrictions**: Limit the key to only the APIs you need
4. **Usage monitoring**: Monitor API usage in Google Cloud Console

## API Key Security Best Practices

- Never commit API keys to version control
- Use domain restrictions in Google Cloud Console
- Monitor API usage regularly
- Rotate keys periodically
- Use separate keys for development and production
