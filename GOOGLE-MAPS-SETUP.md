# Google Maps Setup Guide

## The Problem
Your Google Maps is showing an error because the API key is invalid or not configured properly.

## Quick Fix Steps

### 1. Get a Google Maps API Key
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable these APIs:
   - Maps JavaScript API
   - Places API
   - Geocoding API
4. Create credentials → API Key
5. Copy your API key

### 2. Configure the API Key
Replace `YOUR_GOOGLE_MAPS_API_KEY` in `create-trip-google.html` with your actual API key:

```html
<script async defer src="https://maps.googleapis.com/maps/api/js?key=YOUR_ACTUAL_API_KEY&libraries=places&callback=initMap"></script>
```

### 3. Alternative: Use Without Maps
The app now works even without Google Maps - it will show basic location inputs instead of the interactive map.

## Security Note
- Never commit API keys to version control
- Restrict your API key to specific domains
- Monitor usage to avoid unexpected charges

## Testing
1. Open `create-trip-google.html` in your browser
2. If maps load → Success!
3. If you see "Google Maps not available" → Still works, just without maps