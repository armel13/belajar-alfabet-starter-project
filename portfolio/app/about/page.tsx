export default function About() {
  const skills = [
    { name: 'Python', level: 85 },
    { name: 'SQL', level: 80 },
    { name: 'Excel', level: 90 },
    { name: 'Power BI', level: 75 },
  ];

  return (
    <main className="min-h-screen pt-16 bg-white">
      {/* Header Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            About Me
          </h1>
          <div className="w-24 h-1 bg-teal-600 mx-auto mb-8"></div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
              Professional Background
            </h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                I am T. Armel Fahlevi, a dedicated Data Analyst with a strong passion for transforming
                complex datasets into actionable insights that drive informed business decisions. My approach
                to data analysis combines technical expertise with a keen eye for detail and a commitment
                to continuous learning.
              </p>
              <p>
                Throughout my journey in data analytics, I have developed a comprehensive understanding of
                data-driven decision-making processes. I believe that behind every dataset lies a compelling
                story waiting to be discovered, and it is this curiosity that drives my work every day.
              </p>
              <p>
                My professional philosophy centers on delivering accurate, insightful, and meaningful
                analysis that empowers stakeholders to make strategic decisions with confidence.
              </p>
            </div>
          </div>

          {/* Why Data Analytics Section */}
          <div className="bg-teal-50 rounded-lg p-8 mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
              Why Data Analytics?
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                My journey into data analytics was driven by three core motivations:
              </p>
              <div className="space-y-4 mt-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center text-white font-bold mr-4">
                    1
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Curiosity</h3>
                    <p className="text-gray-600">
                      I am naturally curious about patterns, trends, and the stories that data tells.
                      This innate curiosity fuels my desire to dig deeper into datasets and uncover
                      hidden insights.
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center text-white font-bold mr-4">
                    2
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Logic & Problem-Solving</h3>
                    <p className="text-gray-600">
                      Data analysis requires structured thinking and logical reasoning. I thrive on
                      solving complex problems through systematic analysis and evidence-based approaches.
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center text-white font-bold mr-4">
                    3
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Impact on Decision-Making</h3>
                    <p className="text-gray-600">
                      There is immense satisfaction in knowing that my analysis contributes to strategic
                      business decisions that can positively impact organizations and their stakeholders.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Skills Section */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-8">
              Technical Skills
            </h2>
            <div className="space-y-6">
              {skills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium text-gray-900">{skill.name}</span>
                    <span className="text-gray-600">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-teal-600 h-3 rounded-full transition-all duration-500"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certificates Section */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
              Certifications
            </h2>
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <svg
                  className="w-12 h-12 text-teal-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                  />
                </svg>
              </div>
              <div className="ml-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Data Analyst Certificate
                </h3>
                <p className="text-gray-600 mb-1">Dicoding Indonesia</p>
                <p className="text-sm text-gray-500">
                  Professional certification in data analysis, covering Python, SQL, data visualization,
                  and statistical analysis techniques.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
