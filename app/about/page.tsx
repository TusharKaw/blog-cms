export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">About infoBlizz</h1>
          
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              infoBlizz is a global media company, focusing on business, investing, technology, entrepreneurship, leadership, and lifestyle.
            </p>
            
            <div className="space-y-8">
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Our Mission</h2>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  We deliver information on the people, ideas and technologies changing the world to an audience of affluent business decision makers. 
                  infoBlizz provides the knowledge and context to help them make better decisions and lead more successful lives.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Our Values</h2>
                <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-300">
                  <li>Integrity in all our reporting and business practices</li>
                  <li>Innovation in how we deliver content and serve our audience</li>
                  <li>Excellence in everything we do</li>
                  <li>Respect for our readers, employees, and partners</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Contact Us</h2>
                <p className="text-gray-600 dark:text-gray-300">
                  For general inquiries, please contact us at info@infoBlizz.com
                </p>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
