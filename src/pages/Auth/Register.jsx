"use client"

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// --- Components and Hooks (Self-Contained) ---

// Custom "useRouter" hook to simulate navigation in a single-file app
const useRouter = () => {
  const [path, setPath] = useState("/");

  const navigate = (newPath) => {
    setPath(newPath);
  };

  return { navigate, path };
};

// Mock "useAuthStore" to handle state without a separate file
const useAuthStore = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const register = async (data) => {
    setIsLoading(true);
    setError(null);
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log("Registering with data:", data);
      setIsLoading(false);
      // Simulate a successful response
      return { success: true };
    } catch (err) {
      setIsLoading(false);
      setError("Registration failed. Please check your network connection.");
      throw err;
    }
  };

  return { register, isLoading, error };
};

// Neon Button component
const NeonButton = ({ children, onClick, type = "button", disabled, className = "", size = "md", variant = "primary" }) => {
  const sizeClasses = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-5 py-2.5 text-base",
    lg: "px-6 py-3 text-lg",
  };
  const variantClasses = {
    primary: "bg-neon-blue/80 text-white hover:bg-neon-blue/90",
    secondary: "bg-neon-purple/80 text-white hover:bg-neon-purple/90",
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`relative rounded-full font-bold uppercase tracking-wide transition-all duration-300 transform-gpu
                  ${sizeClasses[size]}
                  ${variantClasses[variant]}
                  ${className}
                  ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
      style={{
        textShadow: "0 0 8px rgba(255,255,255,0.7), 0 0 12px rgba(255,255,255,0.7)",
        boxShadow: "0 0 10px rgba(119, 13, 192, 0.5)",
      }}
    >
      {children}
    </motion.button>
  );
};

// Loading Spinner component
const LoadingSpinner = ({ size = "md" }) => {
  const sizeClasses = {
    sm: "w-4 h-4",
    md: "w-6 h-6",
    lg: "w-8 h-8",
  };
  return (
    <div className={`flex items-center justify-center ${sizeClasses[size]}`}>
      <div className={`animate-spin rounded-full border-2 border-solid border-current border-r-transparent text-neon-pink ${sizeClasses[size]}`}></div>
    </div>
  );
};

// Custom Modal for Messages (instead of alert)
const MessageModal = ({ message, type, onClose }) => {
  const bgColor = type === "error" ? "bg-red-500/20" : "bg-green-500/20";
  const borderColor = type === "error" ? "border-red-500/50" : "border-green-500/50";
  const textColor = type === "error" ? "text-red-400" : "text-green-400";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
    >
      <div className={`w-full max-w-sm p-6 rounded-lg shadow-lg ${bgColor} ${borderColor} border`}>
        <p className={`text-center font-bold ${textColor}`}>{message}</p>
        <div className="mt-4 flex justify-center">
          <NeonButton onClick={onClose} size="sm">
            OK
          </NeonButton>
        </div>
      </div>
    </motion.div>
  );
};

// --- Main Register Component ---
const RegisterPage = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    role: "customer",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [modal, setModal] = useState(null);

  const { register, isLoading, error } = useAuthStore();
  const { navigate } = useRouter();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setModal({ message: "Passwords don't match!", type: "error" });
      return;
    }
    try {
      const { confirmPassword, ...registerData } = formData;
      await register(registerData);
      setModal({ message: "Registration successful!", type: "success" });
      setTimeout(() => navigate("/"), 2000);
    } catch (err) {
      console.error("Registration failed:", err);
      setModal({ message: "Registration failed. Please try again.", type: "error" });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden py-8">
      <AnimatePresence>
        {modal && <MessageModal message={modal.message} type={modal.type} onClose={() => setModal(null)} />}
      </AnimatePresence>
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-16 bg-gradient-to-b from-transparent via-neon-purple to-transparent"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -80, 0],
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: 4,
              repeat: Number.POSITIVE_INFINITY,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50, rotateX: -15 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 w-full max-w-lg mx-4"
      >
        <div className="bg-cyber-dark/80 backdrop-blur-lg border border-neon-purple/30 rounded-2xl p-8 neon-border">
          {/* Logo/Title */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-center mb-8"
          >
            <h1 className="text-4xl font-bold text-neon-purple neon-text mb-2">Join NeonEats</h1>
            <p className="text-gray-400">Create Your Futuristic Food Account</p>
          </motion.div>

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-red-500/20 border border-red-500/50 rounded-lg p-3 mb-6 text-red-400 text-sm"
            >
              {error}
            </motion.div>
          )}

          {/* Registration Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Username */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              <label className="block text-sm font-medium text-gray-300 mb-2">Username</label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-cyber-black/50 border border-neon-purple/30 rounded-lg 
                            text-white placeholder-gray-500 focus:border-neon-purple focus:outline-none 
                            focus:ring-2 focus:ring-neon-purple/20 transition-all duration-300"
                placeholder="Choose a username"
              />
            </motion.div>
            
            {/* Email */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-cyber-black/50 border border-neon-purple/30 rounded-lg 
                            text-white placeholder-gray-500 focus:border-neon-purple focus:outline-none 
                            focus:ring-2 focus:ring-neon-purple/20 transition-all duration-300"
                placeholder="Enter your email"
              />
            </motion.div>

            {/* Phone */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.45, duration: 0.6 }}
            >
              <label className="block text-sm font-medium text-gray-300 mb-2">Phone</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-cyber-black/50 border border-neon-purple/30 rounded-lg 
                            text-white placeholder-gray-500 focus:border-neon-purple focus:outline-none 
                            focus:ring-2 focus:ring-neon-purple/20 transition-all duration-300"
                placeholder="Enter your phone number"
              />
            </motion.div>

            {/* Role Selection */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <label className="block text-sm font-medium text-gray-300 mb-2">Account Type</label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-cyber-black/50 border border-neon-purple/30 rounded-lg 
                            text-white focus:border-neon-purple focus:outline-none 
                            focus:ring-2 focus:ring-neon-purple/20 transition-all duration-300"
              >
                <option value="customer">Customer</option>
                <option value="owner">Restaurant Owner</option>
                <option value="courier">Delivery Courier</option>
              </select>
            </motion.div>

            {/* Password Fields */}
            <div className="grid grid-cols-1 gap-4">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.55, duration: 0.6 }}
              >
                <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-cyber-black/50 border border-neon-purple/30 rounded-lg 
                              text-white placeholder-gray-500 focus:border-neon-purple focus:outline-none 
                              focus:ring-2 focus:ring-neon-purple/20 transition-all duration-300 pr-12"
                    placeholder="Create password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 
                              hover:text-neon-purple transition-colors duration-200"
                  >
                    {showPassword ? "👁️" : "👁️‍🗨️"}
                  </button>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
              >
                <label className="block text-sm font-medium text-gray-300 mb-2">Confirm Password</label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-cyber-black/50 border border-neon-purple/30 rounded-lg 
                              text-white placeholder-gray-500 focus:border-neon-purple focus:outline-none 
                              focus:ring-2 focus:ring-neon-purple/20 transition-all duration-300 pr-12"
                    placeholder="Confirm password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 
                              hover:text-neon-purple transition-colors duration-200"
                  >
                    {showConfirmPassword ? "👁️" : "👁️‍🗨️"}
                  </button>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.6 }}
            >
              <NeonButton type="submit" disabled={isLoading} className="w-full" size="lg" variant="secondary">
                {isLoading ? <LoadingSpinner size="sm" /> : "Create Account"}
              </NeonButton>
            </motion.div>
          </form>

          {/* Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="mt-6 text-center"
          >
            <p className="text-gray-400">
              Already have an account?{" "}
              <a
                href="#"
                onClick={() => navigate("/login")}
                className="text-neon-blue hover:text-neon-pink transition-colors duration-200 font-medium"
              >
                Sign in
              </a>
            </p>
          </motion.div>
        </div>

        {/* Decorative Elements */}
        <motion.div
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 25,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
          className="absolute -top-10 -right-10 w-24 h-24 border border-neon-pink/30 rounded-full"
        />
        <motion.div
          animate={{
            rotate: -360,
          }}
          transition={{
            duration: 18,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
          className="absolute -bottom-10 -left-10 w-20 h-20 border border-neon-blue/30 rounded-full"
        />
      </motion.div>
    </div>
  );
};

// Main App component to handle routing
const App = () => {
  const { path } = useRouter();

  // A simple switch statement for routing
  switch (path) {
    case "/":
    case "/register":
      return <RegisterPage />;
    case "/login":
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-950 text-white">
          <h2 className="text-2xl">Login Page (Not implemented yet)</h2>
          <NeonButton onClick={() => window.location.reload()}>Go back</NeonButton>
        </div>
      );
    default:
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-950 text-white">
          <h2 className="text-2xl">404: Page Not Found</h2>
          <NeonButton onClick={() => window.location.reload()}>Go back</NeonButton>
        </div>
      );
  }
};

export default App;
