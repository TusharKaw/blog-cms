import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Subsidiary Projects',
  description: 'Explore our other exciting projects and initiatives.',
}

type Project = {
  name: string
  description: string
  url: string
  category: string
}

const projects: Project[] = [
  {
    name: 'Gnospedia',
    description: 'An innovative platform for developers to collaborate on open-source projects.',
    url: 'https://alpha.example.com',
    category: 'Wiki'
  },
  {
    name: 'RealCharAI',
    description: 'Advanced analytics and visualization tools for data scientists.',
    url: 'https://datainsights.example.com',
    category: 'AI'
  },
  {
    name: 'Pinanime',
    description: 'Sustainability tracking and carbon footprint calculator for businesses.',
    url: 'https://ecotrack.example.com',
    category: 'Social'
  },
  {
    name: 'ProDevTool',
    description: 'Interactive learning platform with courses on various tech topics.',
    url: 'https://prodevtool.com',
    category: 'Dev Tools'
  },
  {
    name: 'DevCalculators',
    description: 'Wearable device integration for health and wellness tracking.',
    url: 'https://devcalculators.com',
    category: 'Dev Tools'
  }
]

export default function SubsidiaryProjects() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Subsidiary Projects</h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-12">
          Explore our portfolio of innovative projects and initiatives.
        </p>
        
        <div className="space-y-8">
          {projects.map((project, index) => (
            <div key={index} className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">{project.name}</h2>
                  <p className="text-gray-600 dark:text-gray-300 mt-1">{project.description}</p>
                  <span className="inline-block mt-3 px-3 py-1 text-sm font-medium bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded-full">
                    {project.category}
                  </span>
                </div>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors duration-200 whitespace-nowrap"
                >
                  Visit Project ->
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 p-6 bg-gray-50 dark:bg-gray-800/50 rounded-lg border border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Have a project in mind?</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            We're always looking for new challenges and opportunities to collaborate.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-gray-900 hover:bg-gray-700 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors duration-200"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </div>
  )
}
