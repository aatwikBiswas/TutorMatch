import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="min-h-screen bg-white">

      {/* Hero Section */}
      <section className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-teal-50 flex items-center justify-center px-6 pt-20">
        <div className="max-w-3xl mx-auto text-center">

          <div className="inline-block bg-indigo-100 text-indigo-600 text-xs font-semibold px-4 py-1.5 rounded-full mb-6 animate-bounce">
            🌟 Kalyani's First Tutor Platform
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 leading-tight mb-6">
            Find the <span className="text-indigo-600">Perfect Tutor</span>
            <br /> Near You
          </h1>

          <p className="text-gray-500 text-lg md:text-xl mb-10 max-w-xl mx-auto">
            Connect with trusted local tutors in Kalyani. Smart matching, fair pricing, and verified teachers — all in one place.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/signup"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-2xl font-semibold text-sm transition-all duration-200 active:scale-95 shadow-lg shadow-indigo-200"
            >
              Find a Tutor 🔍
            </Link>
            <Link
              to="/signup"
              className="bg-white hover:bg-gray-50 text-indigo-600 border border-indigo-200 px-8 py-4 rounded-2xl font-semibold text-sm transition-all duration-200 active:scale-95"
            >
              Become a Tutor 🎓
            </Link>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8 mt-16">
            <div className="text-center">
              <p className="text-3xl font-bold text-indigo-600">50+</p>
              <p className="text-sm text-gray-400 mt-1">Tutors</p>
            </div>
            <div className="w-px bg-gray-200"></div>
            <div className="text-center">
              <p className="text-3xl font-bold text-indigo-600">200+</p>
              <p className="text-sm text-gray-400 mt-1">Students</p>
            </div>
            <div className="w-px bg-gray-200"></div>
            <div className="text-center">
              <p className="text-3xl font-bold text-indigo-600">10+</p>
              <p className="text-sm text-gray-400 mt-1">Subjects</p>
            </div>
          </div>

        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">

          <p className="text-indigo-500 text-sm font-semibold uppercase tracking-widest mb-3">How it works</p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-16">Simple. Fast. Effective.</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center text-3xl mb-4">🔍</div>
              <h3 className="font-semibold text-gray-700 mb-2">Search</h3>
              <p className="text-sm text-gray-400 leading-relaxed">Filter tutors by subject, class, price and location near you.</p>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-teal-100 rounded-2xl flex items-center justify-center text-3xl mb-4">🤝</div>
              <h3 className="font-semibold text-gray-700 mb-2">Connect</h3>
              <p className="text-sm text-gray-400 leading-relaxed">Send a request to your preferred tutor and chat directly.</p>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center text-3xl mb-4">📚</div>
              <h3 className="font-semibold text-gray-700 mb-2">Learn</h3>
              <p className="text-sm text-gray-400 leading-relaxed">Start your classes online, at home, or at the tutor's place.</p>
            </div>

          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-6 bg-indigo-50">
        <div className="max-w-4xl mx-auto text-center">

          <p className="text-indigo-500 text-sm font-semibold uppercase tracking-widest mb-3">Why TutorMatch</p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-16">Built for fairness & quality</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

            <div className="bg-white rounded-2xl p-6 text-left shadow-sm">
              <div className="text-2xl mb-3">⭐</div>
              <h3 className="font-semibold text-gray-700 mb-1">Smart Value Score</h3>
              <p className="text-sm text-gray-400">Best quality-to-price tutors rank higher — not just the most popular ones.</p>
            </div>

            <div className="bg-white rounded-2xl p-6 text-left shadow-sm">
              <div className="text-2xl mb-3">🚀</div>
              <h3 className="font-semibold text-gray-700 mb-1">New Tutor Boost</h3>
              <p className="text-sm text-gray-400">New teachers get visibility — breaking the monopoly of established tutors.</p>
            </div>

            <div className="bg-white rounded-2xl p-6 text-left shadow-sm">
              <div className="text-2xl mb-3">✅</div>
              <h3 className="font-semibold text-gray-700 mb-1">Verified Tutors</h3>
              <p className="text-sm text-gray-400">Every tutor is manually verified with documents for your trust and safety.</p>
            </div>

            <div className="bg-white rounded-2xl p-6 text-left shadow-sm">
              <div className="text-2xl mb-3">💰</div>
              <h3 className="font-semibold text-gray-700 mb-1">Price Transparency</h3>
              <p className="text-sm text-gray-400">Clear fee structure for home visit, student visit, and online sessions.</p>
            </div>

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-indigo-600 text-white text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to get started?</h2>
        <p className="text-indigo-200 mb-8 text-lg">Join hundreds of students and tutors in Kalyani today.</p>
        <Link
          to="/signup"
          className="bg-white text-indigo-600 font-semibold px-8 py-4 rounded-2xl text-sm hover:bg-indigo-50 transition-all duration-200 active:scale-95 inline-block"
        >
          Join TutorMatch Free 🎓
        </Link>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 bg-gray-900 text-center">
        <p className="text-gray-500 text-sm">© 2025 TutorMatch · Made with ❤️ in Kalyani</p>
      </footer>

    </div>
  )
}

export default Home