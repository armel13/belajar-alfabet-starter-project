export default function Contact() {
  const contactMethods = [
    {
      name: "Email",
      value: "armel.fahlevi@example.com", // Replace with actual email
      href: "mailto:armel.fahlevi@example.com", // Replace with actual email
      icon: "📧",
      description: "Send me an email anytime",
    },
    {
      name: "LinkedIn",
      value: "linkedin.com/in/armel-fahlevi", // Replace with actual LinkedIn
      href: "https://linkedin.com/in/armel-fahlevi", // Replace with actual LinkedIn
      icon: "💼",
      description: "Connect with me professionally",
    },
    {
      name: "GitHub",
      value: "github.com/armel-fahlevi", // Replace with actual GitHub
      href: "https://github.com/armel-fahlevi", // Replace with actual GitHub
      icon: "💻",
      description: "Check out my code repositories",
    },
    {
      name: "WhatsApp",
      value: "+62 XXX XXXX XXXX", // Replace with actual WhatsApp number
      href: "https://wa.me/62XXXXXXXXXX", // Replace with actual WhatsApp link (format: country code + number without + or spaces)
      icon: "💬",
      description: "Message me directly",
    },
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-gray-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              Get In Touch
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              I&apos;m always open to discussing new opportunities, projects, or just having 
              a conversation about data analysis. Feel free to reach out through any of the 
              channels below.
            </p>
            <div className="w-20 h-1 bg-primary-600 mx-auto mt-8"></div>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {contactMethods.map((method) => (
              <a
                key={method.name}
                href={method.href}
                target={method.name !== "Email" ? "_blank" : undefined}
                rel={method.name !== "Email" ? "noopener noreferrer" : undefined}
                className="bg-white rounded-lg border-2 border-gray-200 hover:border-primary-500 p-6 transition-all duration-200 hover:shadow-lg group"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 bg-primary-50 rounded-lg flex items-center justify-center text-3xl group-hover:bg-primary-100 transition-colors">
                      {method.icon}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl font-semibold text-gray-900 mb-1 group-hover:text-primary-600 transition-colors">
                      {method.name}
                    </h3>
                    <p className="text-sm text-gray-500 mb-2">
                      {method.description}
                    </p>
                    <p className="text-primary-600 font-medium truncate">
                      {method.value}
                    </p>
                  </div>
                  <div className="flex-shrink-0">
                    <svg
                      className="w-5 h-5 text-gray-400 group-hover:text-primary-600 transition-colors"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Info Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-md p-8 md:p-12">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Looking for my resume?
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Download my CV to learn more about my experience, skills, and qualifications.
              </p>
              <a
                href="/cv/T_Armel_Fahlevi_CV.pdf"
                download
                className="inline-block px-8 py-4 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Download CV
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Response Time Notice */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary-50 border border-primary-200 rounded-lg p-6 text-center">
            <p className="text-primary-900">
              <span className="font-semibold">Response Time:</span> I typically respond to 
              messages within 24-48 hours. Looking forward to connecting with you!
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
