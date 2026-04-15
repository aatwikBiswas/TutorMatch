import { useState } from 'react'
import { motion } from 'framer-motion'

function Signup() {
  const [role, setRole] = useState('student')

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="min-h-screen bg-gray-50 flex items-center justify-center px-4 relative overflow-hidden"
    >

      {/* Background blobs */}
      <div className="absolute -top-16 -left-16 w-64 h-64 rounded-full bg-indigo-100 opacity-60 animate-pulse"></div>
      <div className="absolute -bottom-12 -right-12 w-52 h-52 rounded-full bg-teal-100 opacity-60 animate-pulse"></div>

      {/* Card */}
      <div className="bg-white border border-gray-100 rounded-3xl p-8 w-full max-w-sm relative z-10 shadow-sm">

        {/* Logo */}
        <div className="text-center mb-6">
          <div className="text-5xl mb-2 animate-bounce inline-block">🎓</div>
          <h1 className="text-xl font-semibold text-gray-800">Create Account</h1>
          <p className="text-sm text-gray-400 mt-1">Join TutorMatch today!</p>
        </div>

        {/* Role switcher */}
        <div className="relative flex bg-gray-100 rounded-xl p-1 mb-5">

          {/* Sliding pill */}
          <div
            className={`absolute top-1 bottom-1 w-1/2 bg-white rounded-lg shadow-sm transition-all duration-300 ease-in-out ${
              role === 'teacher' ? 'left-1/2 -translate-x-1' : 'left-1'
            }`}
          ></div>

          <button
            onClick={() => setRole('student')}
            className={`relative z-10 flex-1 py-2 text-sm font-medium rounded-lg transition-colors duration-300 ${
              role === 'student' ? 'text-indigo-700' : 'text-gray-400'
            }`}
          >
            Student
          </button>

          <button
            onClick={() => setRole('teacher')}
            className={`relative z-10 flex-1 py-2 text-sm font-medium rounded-lg transition-colors duration-300 ${
              role === 'teacher' ? 'text-indigo-700' : 'text-gray-400'
            }`}
          >
            Teacher
          </button>

        </div>

        {/* Fields */}
        <div className="space-y-4">

          {/* Full Name */}
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Full Name</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">👤</span>
              <input
                type="text"
                placeholder="Your full name"
                className="w-full pl-9 pr-4 py-3 border border-gray-200 rounded-xl text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:bg-white transition"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Email address</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">✉</span>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full pl-9 pr-4 py-3 border border-gray-200 rounded-xl text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:bg-white transition"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Password</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">🔒</span>
              <input
                type="password"
                placeholder="Create a password"
                className="w-full pl-9 pr-4 py-3 border border-gray-200 rounded-xl text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:bg-white transition"
              />
            </div>
          </div>

          {/* Student extra field */}
          {role === 'student' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <label className="text-xs text-gray-500 mb-1 block">Your Class</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">📚</span>
                <select className="w-full pl-9 pr-4 py-3 border border-gray-200 rounded-xl text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:bg-white transition text-gray-600">
                  <option value="">Select your class</option>
                  <option>Class 1 - 5</option>
                  <option>Class 6 - 8</option>
                  <option>Class 9 - 10</option>
                  <option>Class 11 - 12</option>
                  <option>JEE / NEET</option>
                </select>
              </div>
            </motion.div>
          )}

          {/* Teacher extra field */}
          {role === 'teacher' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <label className="text-xs text-gray-500 mb-1 block">Your Subject</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">🧑‍🏫</span>
                <input
                  type="text"
                  placeholder="e.g. Math, Physics, English"
                  className="w-full pl-9 pr-4 py-3 border border-gray-200 rounded-xl text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:bg-white transition"
                />
              </div>
            </motion.div>
          )}

        </div>

        {/* Signup button */}
        <button className="w-full mt-6 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white py-3 rounded-xl text-sm font-semibold transition-all duration-200">
          Create Account
        </button>

        {/* Divider */}
        <div className="flex items-center gap-3 my-4">
          <div className="flex-1 h-px bg-gray-100"></div>
          <span className="text-xs text-gray-400">or</span>
          <div className="flex-1 h-px bg-gray-100"></div>
        </div>

        {/* Login link */}
        <p className="text-center text-xs text-gray-400">
          Already have an account?{' '}
          <a href="/login" className="text-indigo-600 font-medium hover:underline">
            Login
          </a>
        </p>

      </div>
    </motion.div>
  )
}

export default Signup