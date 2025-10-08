# API Integration Guide

This document explains how to integrate your GET API with the infoBlizz-style CMS platform.

## API Structure Expected

The platform expects your API to follow this structure:

### Base URL
Set your API base URL in the environment variable:
```bash
NEXT_PUBLIC_API_URL=https://your-api-domain.com/api
```

### Endpoints Required

#### 1. Get All Posts
```
GET /posts
```

**Response Format:**
```json
{
  "data": [
    {
      "id": "string",
      "title": "string",
      "slug": "string",
      "excerpt": "string",
      "content": "string",
      "thumbnailUrl": "string (optional)",
      "tags": ["string"],
      "publishedAt": "ISO date string",
      "author": "string (optional)",
      "category": "string (optional)"
    }
  ],
  "success": true,
  "message": "string (optional)"
}
```

#### 2. Get Single Post
```
GET /posts/{slug}
```

**Response Format:**
```json
{
  "data": {
    "id": "string",
    "title": "string",
    "slug": "string",
    "excerpt": "string",
    "content": "string",
    "thumbnailUrl": "string (optional)",
    "tags": ["string"],
    "publishedAt": "ISO date string",
    "author": "string (optional)",
    "category": "string (optional)"
  },
  "success": true,
  "message": "string (optional)"
}
```

#### 3. Search Posts (Optional)
```
GET /posts/search?q={query}
```

#### 4. Get Posts by Category (Optional)
```
GET /posts/category/{category}
```

#### 5. Get Featured Posts (Optional)
```
GET /posts/featured
```

## Integration Steps

### 1. Update Environment Variables
Create a `.env.local` file in your project root:
```bash
NEXT_PUBLIC_API_URL=https://your-api-domain.com/api
```

### 2. Replace Local Data with API Calls

The platform currently uses local data from `lib/posts.tsx`. To integrate with your API:

1. **Update the homepage** (`app/page.tsx`):
   - Replace `getAllPosts()` calls with `postsApi.getAllPosts()`
   - Handle loading states and error handling

2. **Update individual post pages** (`app/post/[slug]/page.tsx`):
   - Replace local post fetching with `postsApi.getPostBySlug(slug)`

3. **Update admin panel** (`app/conduct-admin/page.tsx`):
   - Replace local post management with API calls
   - Add create, update, delete functionality using `adminApi`

### 3. Example Integration

Here's how to update the homepage to use your API:

```typescript
// In app/page.tsx
import { postsApi } from '@/lib/api'

export default function HomePage() {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchPosts() {
      try {
        setLoading(true)
        const response = await postsApi.getAllPosts()
        
        if (response.success) {
          setPosts(response.data)
        } else {
          setError(response.message || 'Failed to fetch posts')
        }
      } catch (err) {
        setError('An error occurred while fetching posts')
      } finally {
        setLoading(false)
      }
    }

    fetchPosts()
  }, [])

  if (loading) return <div>Loading...</div>
  if (error) return <div>Error: {error}</div>

  // Rest of your component...
}
```

## Features Included

✅ **infoBlizz-style UI Design**
- Centered logo
- Right-side menu with About, FAQs, Privacy Policy, Terms & Conditions, Cookie Policy
- Dark/light theme toggle
- Professional typography and layout

✅ **Admin Panel**
- Accessible only at `/conduct-admin`
- Password-protected (password: `admin123`)
- Create, edit, delete posts
- Search functionality

✅ **Responsive Design**
- Mobile-friendly layout
- Dark mode support
- Professional styling

✅ **API-Ready Structure**
- Pre-built API utility functions
- TypeScript interfaces
- Error handling
- Loading states support

## Next Steps

1. **Provide your GET API endpoint**
2. **Update environment variables**
3. **Test the integration**
4. **Customize styling if needed**

The platform is ready for your API integration. Just provide the GET API endpoint and follow the integration steps above.
