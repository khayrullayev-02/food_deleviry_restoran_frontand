"use client"
import { motion } from "framer-motion"
import { Link } from "react-router-dom"

const NotFound = () => {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="cyber-grid opacity-20" />
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400 rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              opacity: 0,
            }}
            animate={{
              y: [null, -100],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Number.POSITIVE_INFINITY,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="text-center z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* 404 Text */}
          <motion.h1
            className="text-9xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4"
            animate={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{
              duration: 3,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          >
            404
          </motion.h1>

          {/* Glitch Effect */}
          <motion.div
            className="relative mb-8"
            animate={{
              x: [0, -2, 2, 0],
              textShadow: ["0 0 0 transparent", "2px 0 0 #ff0080, -2px 0 0 #00ffff", "0 0 0 transparent"],
            }}
            transition={{
              duration: 0.3,
              repeat: Number.POSITIVE_INFINITY,
              repeatDelay: 2,
            }}
          >
            <h2 className="text-3xl font-semibold text-white mb-2">Sahifa Topilmadi</h2>
            <p className="text-gray-400 text-lg">Siz qidirayotgan sahifa mavjud emas yoki ko'chirilgan</p>
          </motion.div>

          {/* Floating Elements */}
          <div className="relative mb-8">
            {["🍕", "🍔", "🍜", "🥗", "🍰"].map((emoji, index) => (
              <motion.div
                key={index}
                className="absolute text-4xl"
                initial={{
                  x: (index - 2) * 100,
                  y: 0,
                  opacity: 0.7,
                }}
                animate={{
                  y: [0, -20, 0],
                  rotate: [0, 10, -10, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Number.POSITIVE_INFINITY,
                  delay: index * 0.2,
                }}
              >
                {emoji}
              </motion.div>
            ))}
          </div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="space-y-4 mt-16"
          >
            <Link
              to="/"
              className="inline-block px-8 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 transform hover:scale-105"
            >
              Bosh Sahifaga Qaytish
            </Link>

            <div className="flex justify-center space-x-4 mt-4">
              <Link
                to="/login"
                className="px-6 py-2 border border-gray-600 rounded-lg text-gray-300 hover:border-cyan-500 hover:text-cyan-400 transition-all duration-300"
              >
                Kirish
              </Link>
              <Link
                to="/register"
                className="px-6 py-2 border border-gray-600 rounded-lg text-gray-300 hover:border-purple-500 hover:text-purple-400 transition-all duration-300"
              >
                Ro'yxatdan o'tish
              </Link>
            </div>
          </motion.div>

          {/* Error Code */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-12 text-gray-600 text-sm font-mono"
          >
            ERROR_CODE: PAGE_NOT_FOUND_404
          </motion.div>
        </motion.div>
      </div>

      {/* Scanning Line Effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/10 to-transparent h-2"
        animate={{
          y: ["-100vh", "100vh"],
        }}
        transition={{
          duration: 3,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
      />
    </div>
  )
}

export default NotFound
