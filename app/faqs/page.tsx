export default function FAQsPage() {
  const faqs = [
    {
      question: "How often is the content updated?",
      answer: "Our content is updated continuously throughout the day to bring you the latest Tech News and insights."
    },
    {
      question: "Is infoBlizz content free to read?",
      answer: "Yes, most of our content is free to read. Some premium content may require a subscription."
    },
    {
      question: "How can I subscribe to infoBlizz newsletters?",
      answer: "You can subscribe to our newsletters by entering your email address in the newsletter signup form found on our homepage."
    },
    {
      question: "Can I share infoBlizz articles on social media?",
      answer: "Yes, we encourage sharing our articles on social media. Each article has social sharing buttons for easy sharing."
    },
    {
      question: "How do I contact infoBlizz for business inquiries?",
      answer: "For business inquiries, please contact us at business@infoBlizz.com or through our contact form."
    },
    {
      question: "Does infoBlizz have a mobile app?",
      answer: "Yes, infoBlizz has mobile apps available for iOS and Android devices. You can download them from the App Store or Google Play Store."
    }
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">Frequently Asked Questions</h1>
          
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  {faq.question}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-red-50 dark:bg-red-900/20 rounded-lg p-6">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Still have questions?
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              If you can't find the answer you're looking for, please don't hesitate to contact us.
            </p>
            <a 
              href="mailto:support@infoBlizz.com" 
              className="inline-flex items-center text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 font-medium"
            >
              Contact Support
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
