/**
 * Vercel Web Analytics initialization
 * This file initializes Vercel Web Analytics for the application
 */
import { inject } from 'https://esm.sh/@vercel/analytics';

// Initialize Vercel Analytics
inject({
  mode: 'auto', // Automatically detect production/development
  debug: true,  // Enable debug logging in development
});
