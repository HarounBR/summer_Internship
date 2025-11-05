# Security Notice

## Environment Files (.env)

The `.env` file contains sensitive configuration data including admin passwords and API keys.

**IMPORTANT SECURITY MEASURES:**

1. **Never commit .env files to version control**
2. **Add .env to your .gitignore file**
3. **Keep .env files secure on your server**
4. **Use different passwords for different environments**

## For Production Deployment:

- Place the `.env` file in your web server's root directory
- Ensure proper file permissions (readable only by web server)
- Consider using server-side environment variables instead
- Regularly rotate passwords and API keys

## Current Configuration:

- Admin password is now stored in `.env` file
- Password is loaded dynamically from environment config
- Fallback defaults are provided if `.env` file is not accessible
