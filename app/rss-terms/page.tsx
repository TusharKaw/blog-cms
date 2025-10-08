export default function RSSTermsPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">RSS Terms of Use</h1>
          
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">
              Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
            
            <div className="space-y-8">
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Acceptance of Terms</h2>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  By accessing and using infoBlizz RSS feeds, you accept and agree to be bound by the terms and 
                  provision of this agreement. If you do not agree to abide by the above, please do not use our RSS feeds.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Permitted Use</h2>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                  You may use infoBlizz RSS feeds for the following purposes:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-300">
                  <li>Personal, non-commercial use</li>
                  <li>Including our content in your personal blog or website with proper attribution</li>
                  <li>Using RSS readers to stay updated with our latest content</li>
                  <li>Educational and research purposes</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Restrictions</h2>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                  You may NOT use our RSS feeds for:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-300">
                  <li>Commercial purposes without explicit written permission</li>
                  <li>Redistributing our content without proper attribution</li>
                  <li>Modifying or altering our content</li>
                  <li>Using our content in a way that competes with our business</li>
                  <li>Automated scraping or bulk downloading of content</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Attribution Requirements</h2>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                  When using our RSS content, you must:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-300">
                  <li>Include a clear attribution to infoBlizz</li>
                  <li>Link back to the original article on our website</li>
                  <li>Maintain the integrity of our content</li>
                  <li>Not remove or modify copyright notices</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">RSS Feed Availability</h2>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  We reserve the right to modify, suspend, or discontinue our RSS feeds at any time without notice. 
                  We do not guarantee the availability or reliability of our RSS feeds and are not responsible for 
                  any interruptions or errors in the feed delivery.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Content Ownership</h2>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  All content provided through our RSS feeds remains the property of infoBlizz and is protected by 
                  copyright laws. By using our RSS feeds, you acknowledge that you do not acquire any ownership rights 
                  to the content.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Limitation of Liability</h2>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  infoBlizz shall not be liable for any direct, indirect, incidental, special, or consequential damages 
                  arising out of the use or inability to use our RSS feeds, even if we have been advised of the 
                  possibility of such damages.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Changes to Terms</h2>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  We reserve the right to modify these RSS Terms of Use at any time. Changes will be effective 
                  immediately upon posting. Your continued use of our RSS feeds after any changes constitutes 
                  acceptance of the new terms.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Contact Information</h2>
                <p className="text-gray-600 dark:text-gray-300">
                  If you have any questions about these RSS Terms of Use, please contact us at 
                  <a href="mailto:legal@infoblizz.com" className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300">
                    legal@infoblizz.com
                  </a>
                </p>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
