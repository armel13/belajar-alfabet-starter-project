export default function Projects() {
  const projects = [
    {
      id: 1,
      title: 'Sales Data Dashboard',
      category: 'Excel & Power BI',
      description: 'Built an interactive dashboard to visualize company sales performance and identify key revenue drivers. The dashboard provides real-time insights into sales trends, regional performance, and product category analysis, enabling data-driven strategic decisions.',
      tools: ['Excel', 'Power BI', 'DAX'],
      highlights: [
        'Automated monthly sales reporting',
        'Created 15+ interactive visualizations',
        'Identified 3 key revenue optimization opportunities',
      ],
    },
    {
      id: 2,
      title: 'Customer Behavior Analysis',
      category: 'Python & SQL',
      description: 'Analyzed customer purchasing patterns and segmented users for targeted marketing campaigns. This comprehensive analysis revealed distinct customer segments based on behavior, preferences, and value, leading to more effective marketing strategies.',
      tools: ['Python', 'SQL', 'Pandas', 'Matplotlib'],
      highlights: [
        'Analyzed 50,000+ customer transactions',
        'Identified 5 distinct customer segments',
        'Improved marketing campaign ROI by segmentation',
      ],
    },
    {
      id: 3,
      title: 'COVID-19 Data Visualization',
      category: 'Python',
      description: 'Cleaned and visualized global COVID-19 datasets using Matplotlib and Seaborn to extract insights on trends and recovery rates. The project involved data cleaning, transformation, and creating compelling visualizations to communicate pandemic patterns.',
      tools: ['Python', 'Matplotlib', 'Seaborn', 'NumPy'],
      highlights: [
        'Processed datasets from 200+ countries',
        'Created time-series trend analysis',
        'Visualized recovery rate patterns across regions',
      ],
    },
  ];

  return (
    <main className="min-h-screen pt-16 bg-white">
      {/* Header Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            My Projects
          </h1>
          <div className="w-24 h-1 bg-teal-600 mx-auto mb-8"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A showcase of my data analysis projects demonstrating technical skills,
            analytical thinking, and problem-solving capabilities.
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-1 gap-8">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <div className="p-8">
                  {/* Project Number Badge */}
                  <div className="inline-block px-3 py-1 bg-teal-100 text-teal-700 rounded-full text-sm font-semibold mb-4">
                    Project {index + 1}
                  </div>

                  {/* Project Title & Category */}
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    {project.title}
                  </h2>
                  <p className="text-teal-600 font-medium mb-4">{project.category}</p>

                  {/* Description */}
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Tools Used */}
                  <div className="mb-6">
                    <h3 className="text-sm font-semibold text-gray-900 mb-3">
                      Tools & Technologies:
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {project.tools.map((tool) => (
                        <span
                          key={tool}
                          className="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-sm font-medium"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Key Highlights */}
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 mb-3">
                      Key Highlights:
                    </h3>
                    <ul className="space-y-2">
                      {project.highlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-start">
                          <svg
                            className="w-5 h-5 text-teal-600 mr-2 flex-shrink-0 mt-0.5"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                              clipRule="evenodd"
                            />
                          </svg>
                          <span className="text-gray-600">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Project Footer */}
                <div className="bg-gray-50 px-8 py-4 border-t border-gray-200">
                  <button className="text-teal-600 font-medium hover:text-teal-700 transition-colors flex items-center">
                    View Details
                    <svg
                      className="w-4 h-4 ml-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Interested in Working Together?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            I&apos;m always open to discussing new projects and opportunities.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-4 bg-teal-600 text-white rounded-lg font-medium hover:bg-teal-700 transition-colors shadow-lg hover:shadow-xl"
          >
            Get In Touch
          </a>
        </div>
      </section>
    </main>
  );
}
