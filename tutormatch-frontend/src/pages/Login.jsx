import { useState } from 'react'
import { motion } from 'framer-motion'

function Login() {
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
          <h1 className="text-xl font-semibold text-gray-800">TutorMatch</h1>
          <p className="text-sm text-gray-400 mt-1">Welcome back!</p>
        </div>

        {/* Fields */}
        <div className="space-y-4">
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

          <div>
            <label className="text-xs text-gray-500 mb-1 block">Password</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">🔒</span>
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full pl-9 pr-4 py-3 border border-gray-200 rounded-xl text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:bg-white transition"
              />
            </div>
          </div>
        </div>

        {/* Forgot password */}
        <div className="text-right mt-2 mb-4">
          <a href="#" className="text-xs text-indigo-500 hover:underline">Forgot password?</a>
        </div>

        {/* Login button */}
        <button className="w-full bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white py-3 rounded-xl text-sm font-semibold transition-all duration-200">
          Login
        </button>

        {/* Divider */}
        <div className="flex items-center gap-3 my-4">
          <div className="flex-1 h-px bg-gray-100"></div>
          <span className="text-xs text-gray-400">or</span>
          <div className="flex-1 h-px bg-gray-100"></div>
        </div>

        {/* Signup link */}
        <p className="text-center text-xs text-gray-400">
          New to TutorMatch?{' '}
          <a href="/signup" className="text-indigo-600 font-medium hover:underline">
            Create account
          </a>
        </p>

      </div>
    </motion.div>
  )
}

export default Login