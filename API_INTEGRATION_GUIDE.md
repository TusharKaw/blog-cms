# API Integration Guide

## Overview
This blog CMS has been successfully integrated with the external API endpoint to fetch blog posts dynamically.

## API Endpoint
- **URL**: `https://pteei25t5f.execute-api.ap-south-1.amazonaws.com/default/infoblizz-get`
- **Method**: GET
- **Response Format**: JSON

## API Response Structure
```json
{
  "status": "success",
  "collection": "infoblizz",
  "page": 1,
  "limit": 10,
  "total": 5,
  "data": [
    {
      "_id": "68e6a3e30de60093e3f5841c",
      "id": "blog-005",
      "title": "The Future of Sleep: How Technology Is Helping Us Rest Smarter, Not Longer",
      "author": {
        "name": "Tushar Kaw",
        "profile_url": "https://example.com/authors/tusharkaw"
      },
      "date": "2025-10-11",
      "tags": ["Sleep", "Technology", "AI", "Health", "Wellness", "Wearables"],
      "excerpt": "From AI-powered pillows to smart mattresses...",
      "content": [
        {
          "type": "paragraph",
          "text": "Sleep has always been one of humanity's greatest mysteries..."
        },
        {
          "type": "quote",
          "text": "Good sleep is not about the hours you spend in bed..."
        },
        {
          "type": "list",
          "style": "unordered",
          "items": ["AI sleep coaches recommend optimal bedtime schedules.", "..."]
        },
        {
          "type": "break"
        }
      ],
      "cover_image": {
        "url": "https://example.com/images/ai-web-dev.jpg",
        "alt": "Illustration showing AI integrating with web development tools"
      }
    }
  ]
}
```

## Content Types Supported
The API supports rich content blocks:
- **paragraph**: Regular text paragraphs
- **quote**: Blockquotes with special styling
- **list**: Ordered and unordered lists
- **break**: Horizontal rule separators

## Implementation Details

### Files Modified
1. **`lib/api.ts`** - API service functions and type definitions
2. **`app/page.tsx`** - Homepage updated to fetch from API
3. **`app/post/[slug]/page.tsx`** - Individual post page updated for API integration
4. **`app/api/posts/route.ts`** - API proxy to handle CORS and provide fallback data

### Key Features
- ✅ Dynamic content fetching from external API
- ✅ Rich content rendering (paragraphs, quotes, lists, breaks)
- ✅ Loading states with skeleton components
- ✅ Error handling with retry functionality
- ✅ Hydration-safe client-side rendering
- ✅ CORS handling via API proxy
- ✅ Fallback data when API is unavailable
- ✅ Responsive design maintained
- ✅ SEO-friendly with proper meta tags
- ✅ Author information display
- ✅ Cover image support
- ✅ Tag-based filtering and search

### Content Rendering
The `renderContentBlocks` function converts API content blocks to HTML:
- Paragraphs are wrapped in `<p>` tags
- Quotes become styled blockquotes with red left border
- Lists are rendered as `<ul>` or `<ol>` with proper styling
- Breaks become horizontal rules

### Error Handling
- Network errors are caught and displayed with retry options
- Loading states prevent layout shifts
- Fallback images for missing cover images
- Graceful degradation when API is unavailable
- API proxy handles CORS issues automatically
- Fallback content shown when API is unreachable

### Hydration Fixes
- Client-side mounting checks prevent hydration mismatches
- Consistent date formatting across server and client
- Proper loading states that match between SSR and client

## Usage
The blog now automatically fetches content from the API on page load. The system uses an internal API proxy (`/api/posts`) that handles CORS issues and provides fallback data when the external API is unavailable.

## Future Enhancements
- Add caching layer for better performance
- Implement pagination for large datasets
- Add search functionality
- Support for more content types (images, videos, etc.)
- Admin interface for content management
