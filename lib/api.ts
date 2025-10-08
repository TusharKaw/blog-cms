// API utility functions for CMS integration
// This file will be used to integrate with your GET API

export interface ContentBlock {
  type: 'paragraph' | 'quote' | 'list' | 'break'
  text?: string
  style?: 'unordered' | 'ordered'
  items?: string[]
}

export interface Author {
  name: string
  profile_url: string
}

export interface CoverImage {
  url: string
  alt: string
}

export interface ApiPost {
  _id: string
  id: string
  title: string
  author: Author
  date: string
  tags: string[]
  excerpt: string
  content: ContentBlock[]
  cover_image?: CoverImage
}

export interface ApiResponse {
  status: string
  collection: string
  page: number
  limit: number
  total: number
  data: ApiPost[]  // The API actually returns "data" not "calculators"
}

// Base API configuration
const API_BASE_URL = '/api/posts'

// Generic API call function
async function apiCall<T>(endpoint: string = '', options: RequestInit = {}): Promise<T> {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        ...options.headers,
      },
      mode: 'cors',
      credentials: 'omit',
      ...options,
    })

    if (!response.ok) {
      throw new Error(`API call failed: ${response.status} ${response.statusText}`)
    }

    const data = await response.json()
    return data
  } catch (error) {
    console.error('API call error:', error)
    // Return a fallback response structure instead of throwing
    return {
      status: 'error',
      collection: 'infoblizz',
      page: 1,
      limit: 10,
      total: 0,
      data: []
    } as T
  }
}

// Fallback data for when API is unavailable
const fallbackPosts: ApiPost[] = [
  {
    _id: "fallback-1",
    id: "fallback-1",
    title: "Welcome to infoBlizz",
    author: {
      name: "infoBlizz Team",
      profile_url: "#"
    },
    date: "2025-01-15",
    tags: ["Welcome", "Getting Started"],
    excerpt: "Welcome to infoBlizz! This is a fallback post shown when the API is unavailable.",
    content: [
      {
        type: "paragraph",
        text: "Welcome to infoBlizz! This is a fallback post that appears when the main API is temporarily unavailable."
      },
      {
        type: "paragraph",
        text: "Please check your internet connection and try refreshing the page to load the latest content."
      }
    ]
  }
]

// Posts API functions
export const postsApi = {
  // Get all posts from the API
  async getAllPosts(): Promise<ApiResponse> {
    const response = await apiCall<ApiResponse>()
    
    // If API failed, return fallback data
    if (response.status === 'error' || !response.data || response.data.length === 0) {
      return {
        status: 'success',
        collection: 'infoblizz',
        page: 1,
        limit: 10,
        total: fallbackPosts.length,
        data: fallbackPosts
      }
    }
    return response
  },

  // Get a single post by id
  async getPostById(id: string): Promise<ApiPost | null> {
    const response = await apiCall<ApiResponse>()
    if (response.status === 'error' || !response.data) {
      return fallbackPosts.find(post => post.id === id) || fallbackPosts[0]
    }
    return response.data.find(post => post.id === id) || null
  },

  // Get posts by tag
  async getPostsByTag(tag: string): Promise<ApiPost[]> {
    const response = await apiCall<ApiResponse>()
    if (response.status === 'error' || !response.data) {
      return fallbackPosts.filter(post => 
        post.tags.some(t => t.toLowerCase().includes(tag.toLowerCase()))
      )
    }
    return response.data.filter(post => 
      post.tags.some(t => t.toLowerCase().includes(tag.toLowerCase()))
    )
  },

  // Search posts
  async searchPosts(query: string): Promise<ApiPost[]> {
    const response = await apiCall<ApiResponse>()
    if (response.status === 'error' || !response.data) {
      const searchTerm = query.toLowerCase()
      return fallbackPosts.filter(post => 
        post.title.toLowerCase().includes(searchTerm) ||
        post.excerpt.toLowerCase().includes(searchTerm) ||
        post.tags.some(tag => tag.toLowerCase().includes(searchTerm))
      )
    }
    const searchTerm = query.toLowerCase()
    return response.data.filter(post => 
      post.title.toLowerCase().includes(searchTerm) ||
      post.excerpt.toLowerCase().includes(searchTerm) ||
      post.tags.some(tag => tag.toLowerCase().includes(searchTerm))
    )
  }
}

// Utility function to convert API post to local post format
export function convertApiPostToLocal(apiPost: ApiPost) {
  return {
    id: apiPost.id,
    title: apiPost.title,
    slug: apiPost.id, // Use id as slug since API doesn't have slug field
    excerpt: apiPost.excerpt,
    contentHtml: renderContentBlocks(apiPost.content),
    thumbnailUrl: apiPost.cover_image?.url,
    tags: apiPost.tags,
    publishedAt: apiPost.date,
    author: apiPost.author.name,
  }
}

// Function to render content blocks to HTML
export function renderContentBlocks(content: ContentBlock[]): string {
  return content.map(block => {
    switch (block.type) {
      case 'paragraph':
        return `<p>${block.text || ''}</p>`
      case 'quote':
        return `<blockquote class="border-l-4 border-red-500 pl-4 italic text-gray-600 dark:text-gray-400 my-6">"${block.text || ''}"</blockquote>`
      case 'list':
        const listItems = block.items?.map(item => `<li>${item}</li>`).join('') || ''
        const listTag = block.style === 'ordered' ? 'ol' : 'ul'
        return `<${listTag} class="my-4 space-y-2">${listItems}</${listTag}>`
      case 'break':
        return '<hr class="my-8 border-gray-200 dark:border-gray-700">'
      default:
        return ''
    }
  }).join('')
}

// Hook for using posts API (can be used in components)
export function usePostsApi() {
  return {
    getAllPosts: postsApi.getAllPosts,
    getPostById: postsApi.getPostById,
    getPostsByTag: postsApi.getPostsByTag,
    searchPosts: postsApi.searchPosts,
  }
}
