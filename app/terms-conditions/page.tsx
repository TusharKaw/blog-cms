export default function TermsConditionsPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">Terms & Conditions</h1>
          
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">
              Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
            
            <div className="space-y-8">
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Acceptance of Terms</h2>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  By accessing and using this website, you accept and agree to be bound by the terms and 
                  provision of this agreement. If you do not agree to abide by the above, please do not use this service.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Use License</h2>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                  Permission is granted to temporarily download one copy of the materials on infoBlizz' website 
                  for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title.
                </p>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  Under this license you may not:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-300 mt-2">
                  <li>Modify or copy the materials</li>
                  <li>Use the materials for any commercial purpose or for any public display</li>
                  <li>Attempt to reverse engineer any software contained on the website</li>
                  <li>Remove any copyright or other proprietary notations from the materials</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Disclaimer</h2>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  The materials on infoBlizz' website are provided on an 'as is' basis. infoBlizz makes no warranties, 
                  expressed or implied, and hereby disclaims and negates all other warranties including without limitation, 
                  implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement 
                  of intellectual property or other violation of rights.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Limitations</h2>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  In no event shall infoBlizz or its suppliers be liable for any damages (including, without limitation, 
                  damages for loss of data or profit, or due to business interruption) arising out of the use or 
                  inability to use the materials on infoBlizz' website, even if infoBlizz or a infoBlizz authorized representative 
                  has been notified orally or in writing of the possibility of such damage.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Contact Information</h2>
                <p className="text-gray-600 dark:text-gray-300">
                  If you have any questions about these Terms & Conditions, please contact us at legal@infoBlizz.com
                </p>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
