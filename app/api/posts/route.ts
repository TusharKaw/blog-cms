import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const response = await fetch('https://pteei25t5f.execute-api.ap-south-1.amazonaws.com/default/infoblizz-get', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      // Add cache control
      next: { revalidate: 300 } // Cache for 5 minutes
    })

    if (!response.ok) {
      throw new Error(`API call failed: ${response.status} ${response.statusText}`)
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error('API proxy error:', error)
    
    // Return fallback data
    return NextResponse.json({
      status: 'success',
      collection: 'infoblizz',
      page: 1,
      limit: 10,
      total: 1,
      data: [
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
    })
  }
}
