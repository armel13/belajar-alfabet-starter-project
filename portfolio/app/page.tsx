import Link from "next/link";

export default function Home() {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            {/* Greeting */}
            <div className="mb-6">
              <span className="inline-block px-4 py-2 bg-primary-50 text-primary-700 rounded-full text-sm font-medium">
                Welcome to my portfolio
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Hi, I&apos;m{" "}
              <span className="text-primary-600">T. Armel Fahlevi</span>
            </h1>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-gray-700 mb-8">
              A Data Analyst who transforms data into meaningful insights
            </h2>

            {/* Subtext */}
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto mb-12 leading-relaxed">
              Passionate, detail-oriented, and driven by curiosity to discover stories behind data.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/projects"
                className="w-full sm:w-auto px-8 py-4 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                View My Work
              </Link>
              <a
                href="/cv/T_Armel_Fahlevi_CV.pdf"
                download
                className="w-full sm:w-auto px-8 py-4 bg-white text-gray-900 font-medium rounded-lg border-2 border-gray-300 hover:border-primary-600 hover:text-primary-600 transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              >
                Download CV
              </a>
            </div>

            {/* Quick Stats */}
            <div className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600 mb-2">4+</div>
                <div className="text-sm text-gray-600 font-medium">Core Skills</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600 mb-2">3+</div>
                <div className="text-sm text-gray-600 font-medium">Projects Completed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600 mb-2">1</div>
                <div className="text-sm text-gray-600 font-medium">Professional Certificate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick About Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Turning Data Into Actionable Insights
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              I specialize in analyzing complex datasets, creating compelling visualizations, 
              and delivering data-driven recommendations that help businesses make informed decisions. 
              With expertise in Python, SQL, Excel, and Power BI, I bring clarity to complexity.
            </p>
            <Link
              href="/about"
              className="inline-block text-primary-600 font-medium hover:text-primary-700 transition-colors"
            >
              Learn more about me →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
