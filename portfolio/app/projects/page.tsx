export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "Sales Data Dashboard",
      description:
        "Built an interactive dashboard to visualize company sales performance and identify key revenue drivers. The dashboard provides real-time insights into sales trends, regional performance, and product category analysis.",
      technologies: ["Excel", "Power BI"],
      highlights: [
        "Analyzed 50,000+ sales transactions",
        "Identified top 20% products generating 80% revenue",
        "Created automated monthly reporting system",
      ],
      category: "Business Intelligence",
    },
    {
      id: 2,
      title: "Customer Behavior Analysis",
      description:
        "Analyzed customer purchasing patterns and segmented users for targeted marketing campaigns. Utilized clustering algorithms to identify distinct customer groups and their characteristics.",
      technologies: ["Python", "SQL"],
      highlights: [
        "Segmented 10,000+ customers into 5 distinct groups",
        "Improved marketing campaign ROI by 35%",
        "Developed predictive model for customer churn",
      ],
      category: "Data Analysis",
    },
    {
      id: 3,
      title: "COVID-19 Data Visualization",
      description:
        "Cleaned and visualized global COVID-19 datasets using Matplotlib and Seaborn to extract insights on trends and recovery rates. Created comprehensive visualizations showing pandemic progression across different regions.",
      technologies: ["Python", "Matplotlib", "Seaborn"],
      highlights: [
        "Processed data from 200+ countries",
        "Created 15+ interactive visualizations",
        "Identified correlation between policy measures and case trends",
      ],
      category: "Data Visualization",
    },
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-gray-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              My Projects
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A showcase of data analysis projects demonstrating my skills in 
              data visualization, statistical analysis, and business intelligence.
            </p>
            <div className="w-20 h-1 bg-primary-600 mx-auto mt-8"></div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-lg border border-gray-200 hover:border-primary-400 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group"
              >
                {/* Project Header */}
                <div className="bg-gradient-to-br from-primary-500 to-primary-600 p-6">
                  <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-xs font-medium rounded-full mb-3">
                    {project.category}
                  </span>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {project.title}
                  </h3>
                </div>

                {/* Project Body */}
                <div className="p-6">
                  <p className="text-gray-700 mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-900 mb-3">
                      Technologies Used:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-md border border-gray-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Key Highlights */}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-3">
                      Key Highlights:
                    </h4>
                    <ul className="space-y-2">
                      {project.highlights.map((highlight, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-2 text-sm text-gray-700"
                        >
                          <span className="text-primary-600 mt-1">✓</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Want to see more or discuss a project?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            I&apos;m always excited to take on new challenges and collaborate on data-driven projects.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-block px-8 py-4 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Contact Me
            </a>
            <a
              href="/cv/T_Armel_Fahlevi_CV.pdf"
              download
              className="inline-block px-8 py-4 bg-white text-gray-900 font-medium rounded-lg border-2 border-gray-300 hover:border-primary-600 hover:text-primary-600 transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              Download CV
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
