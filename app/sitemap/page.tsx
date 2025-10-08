export default function SitemapPage() {
  const siteStructure = {
    main: [
      { name: "Home", href: "/", description: "Latest news and featured articles" },
      { name: "About", href: "/about", description: "Learn about infoBlizz and our mission" },
      { name: "Contact Us", href: "/contact", description: "Get in touch with our team" },
    ],
    legal: [
      { name: "Terms of Service", href: "/terms-conditions", description: "Terms and conditions for using our platform" },
      { name: "Privacy Policy", href: "/privacy-policy", description: "How we collect and use your information" },
      { name: "Cookie Policy", href: "/cookie-policy", description: "Information about our use of cookies" },
      { name: "RSS Terms of Use", href: "/rss-terms", description: "Terms for using our RSS feeds" },
    ],
    support: [
      { name: "FAQs", href: "/faqs", description: "Frequently asked questions" },
    ],
    admin: [
      { name: "Admin Panel", href: "/conduct-admin", description: "Content management system (restricted access)" },
    ]
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">Site Map</h1>
          
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-12">
            Navigate through all the pages and sections available on infoBlizz. 
            Find what you're looking for quickly and easily.
          </p>

          <div className="space-y-12">
            {/* Main Pages */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-2">
                Main Pages
              </h2>
              <div className="grid gap-4">
                {siteStructure.main.map((page) => (
                  <div key={page.name} className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                    <a 
                      href={page.href}
                      className="text-lg font-semibold text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 transition-colors"
                    >
                      {page.name}
                    </a>
                    <p className="text-gray-600 dark:text-gray-300 mt-1">
                      {page.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Legal Pages */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-2">
                Legal & Policies
              </h2>
              <div className="grid gap-4">
                {siteStructure.legal.map((page) => (
                  <div key={page.name} className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                    <a 
                      href={page.href}
                      className="text-lg font-semibold text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 transition-colors"
                    >
                      {page.name}
                    </a>
                    <p className="text-gray-600 dark:text-gray-300 mt-1">
                      {page.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Support Pages */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-2">
                Support & Help
              </h2>
              <div className="grid gap-4">
                {siteStructure.support.map((page) => (
                  <div key={page.name} className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                    <a 
                      href={page.href}
                      className="text-lg font-semibold text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 transition-colors"
                    >
                      {page.name}
                    </a>
                    <p className="text-gray-600 dark:text-gray-300 mt-1">
                      {page.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Admin Pages */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-2">
                Administrative
              </h2>
              <div className="grid gap-4">
                {siteStructure.admin.map((page) => (
                  <div key={page.name} className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                    <a 
                      href={page.href}
                      className="text-lg font-semibold text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 transition-colors"
                    >
                      {page.name}
                    </a>
                    <p className="text-gray-600 dark:text-gray-300 mt-1">
                      {page.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Additional Information */}
          <div className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Content Categories</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Our content is organized into the following categories:
            </p>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {["Business", "Technology", "Markets", "Finance", "Leadership"].map((category) => (
                <div key={category} className="bg-red-50 dark:bg-red-900/20 rounded-lg p-4 text-center">
                  <h3 className="font-semibold text-red-700 dark:text-red-400">{category}</h3>
                </div>
              ))}
            </div>
          </div>

          {/* Search Information */}
          <div className="mt-12 bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Can't find what you're looking for?
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Use our search functionality on the homepage to find specific articles and content.
            </p>
            <a 
              href="/"
              className="inline-flex items-center text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 font-medium"
            >
              Go to Homepage
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
