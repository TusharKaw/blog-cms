// API utility functions for CMS integration
// This file will be used to integrate with your GET API

export interface ApiPost {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  thumbnailUrl?: string
  tags: string[]
  publishedAt: string
  author?: string
  category?: string
}

export interface ApiResponse<T> {
  data: T
  success: boolean
  message?: string
}

// Base API configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api'

// Generic API call function
async function apiCall<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    })

    if (!response.ok) {
      throw new Error(`API call failed: ${response.status} ${response.statusText}`)
    }

    const data = await response.json()
    return data
  } catch (error) {
    console.error('API call error:', error)
    return {
      data: null as T,
      success: false,
      message: error instanceof Error ? error.message : 'Unknown error occurred'
    }
  }
}

// Posts API functions
export const postsApi = {
  // Get all posts
  async getAllPosts(): Promise<ApiResponse<ApiPost[]>> {
    return apiCall<ApiPost[]>('/posts')
  },

  // Get a single post by slug
  async getPostBySlug(slug: string): Promise<ApiResponse<ApiPost>> {
    return apiCall<ApiPost>(`/posts/${slug}`)
  },

  // Get posts by category
  async getPostsByCategory(category: string): Promise<ApiResponse<ApiPost[]>> {
    return apiCall<ApiPost[]>(`/posts/category/${category}`)
  },

  // Search posts
  async searchPosts(query: string): Promise<ApiResponse<ApiPost[]>> {
    return apiCall<ApiPost[]>(`/posts/search?q=${encodeURIComponent(query)}`)
  },

  // Get featured posts
  async getFeaturedPosts(): Promise<ApiResponse<ApiPost[]>> {
    return apiCall<ApiPost[]>('/posts/featured')
  }
}

// Admin API functions (for future use)
export const adminApi = {
  // Create a new post
  async createPost(post: Omit<ApiPost, 'id' | 'publishedAt'>): Promise<ApiResponse<ApiPost>> {
    return apiCall<ApiPost>('/admin/posts', {
      method: 'POST',
      body: JSON.stringify(post),
    })
  },

  // Update an existing post
  async updatePost(id: string, post: Partial<ApiPost>): Promise<ApiResponse<ApiPost>> {
    return apiCall<ApiPost>(`/admin/posts/${id}`, {
      method: 'PUT',
      body: JSON.stringify(post),
    })
  },

  // Delete a post
  async deletePost(id: string): Promise<ApiResponse<void>> {
    return apiCall<void>(`/admin/posts/${id}`, {
      method: 'DELETE',
    })
  }
}

// Utility function to convert API post to local post format
export function convertApiPostToLocal(apiPost: ApiPost) {
  return {
    id: apiPost.id,
    title: apiPost.title,
    slug: apiPost.slug,
    excerpt: apiPost.excerpt,
    content: apiPost.content,
    thumbnailUrl: apiPost.thumbnailUrl,
    tags: apiPost.tags,
    publishedAt: apiPost.publishedAt,
    author: apiPost.author,
    category: apiPost.category,
  }
}

// Hook for using posts API (can be used in components)
export function usePostsApi() {
  return {
    getAllPosts: postsApi.getAllPosts,
    getPostBySlug: postsApi.getPostBySlug,
    getPostsByCategory: postsApi.getPostsByCategory,
    searchPosts: postsApi.searchPosts,
    getFeaturedPosts: postsApi.getFeaturedPosts,
  }
}
