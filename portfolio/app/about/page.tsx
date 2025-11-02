export default function About() {
  const skills = [
    {
      name: "Python",
      description: "Data analysis, visualization, and automation",
      level: "Advanced",
    },
    {
      name: "SQL",
      description: "Database querying and data manipulation",
      level: "Advanced",
    },
    {
      name: "Excel",
      description: "Advanced formulas, pivot tables, and data modeling",
      level: "Advanced",
    },
    {
      name: "Power BI",
      description: "Interactive dashboards and business intelligence",
      level: "Intermediate",
    },
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-gray-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              About Me
            </h1>
            <div className="w-20 h-1 bg-primary-600 mx-auto"></div>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Professional Background
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              I am a dedicated Data Analyst with a strong passion for transforming raw data 
              into actionable insights that drive business decisions. My analytical mindset, 
              combined with technical expertise, allows me to uncover patterns and trends 
              that help organizations optimize their operations and achieve their goals.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              With a foundation in data-driven decision-making and a commitment to continuous 
              learning, I approach every project with curiosity and attention to detail. 
              I believe that behind every dataset lies a story waiting to be discovered, 
              and my role is to bring that story to light through careful analysis and 
              compelling visualization.
            </p>
          </div>
        </div>
      </section>

      {/* Why Data Analysis Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Why Data Analysis?
          </h2>
          <div className="bg-white rounded-lg shadow-md p-8">
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              My journey into data analysis was driven by three core motivations:
            </p>
            <div className="space-y-6 mt-8">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                    <span className="text-2xl">🔍</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Curiosity</h3>
                  <p className="text-gray-700">
                    I am naturally curious about understanding the &quot;why&quot; behind patterns and trends. 
                    Data analysis satisfies this curiosity by revealing insights hidden within numbers.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                    <span className="text-2xl">🧠</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Logic & Problem-Solving</h3>
                  <p className="text-gray-700">
                    I enjoy the logical and structured approach required to solve complex problems. 
                    Data analysis provides a framework to tackle challenges systematically.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                    <span className="text-2xl">📊</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Impact on Decision-Making</h3>
                  <p className="text-gray-700">
                    I am motivated by the tangible impact that data-driven insights have on business 
                    decisions, helping organizations move forward with confidence and clarity.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Technical Skills
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skills.map((skill) => (
              <div
                key={skill.name}
                className="bg-gray-50 rounded-lg p-6 border border-gray-200 hover:border-primary-400 hover:shadow-md transition-all duration-200"
              >
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-semibold text-gray-900">
                    {skill.name}
                  </h3>
                  <span className="px-3 py-1 bg-primary-100 text-primary-700 text-xs font-medium rounded-full">
                    {skill.level}
                  </span>
                </div>
                <p className="text-gray-600">{skill.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certificates Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Certifications
          </h2>
          <div className="bg-white rounded-lg shadow-md p-8 border-l-4 border-primary-600">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-primary-100 rounded-lg flex items-center justify-center">
                  <span className="text-3xl">🎓</span>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Data Analyst Certificate
                </h3>
                <p className="text-primary-600 font-medium mb-2">Dicoding Indonesia</p>
                <p className="text-gray-600">
                  Comprehensive certification covering data analysis fundamentals, Python programming, 
                  data visualization, and statistical analysis techniques.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Interested in working together?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            I&apos;m always open to discussing new opportunities and projects.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-4 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            Get In Touch
          </a>
        </div>
      </section>
    </div>
  );
}
