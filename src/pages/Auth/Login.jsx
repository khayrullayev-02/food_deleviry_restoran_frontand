"use client"

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// --- Components and Hooks (Self-Contained) ---

// Custom "useRouter" hook to simulate navigation in a single-file app
const useRouter = () => {
  const [path, setPath] = useState("/login");

  const navigate = (newPath) => {
    setPath(newPath);
  };

  return { navigate, path };
};

// Mock "useAuthStore" to handle state without a separate file
const useAuthStore = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [user, setUser] = useState(null);

  const login = async (data) => {
    setIsLoading(true);
    setError(null);
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log("Logging in with data:", data);

      // MOCK: Simulate a successful login and return a user with a role
      // For demonstration, let's set a role based on email.
      let mockUser = {
        email: data.email,
        username: data.username,
        role: 'customer'
      };

      if (data.email.includes("owner")) {
          mockUser.role = "owner";
      } else if (data.email.includes("courier")) {
          mockUser.role = "courier";
      }

      setUser(mockUser);
      setIsLoading(false);
      return { success: true };
    } catch (err) {
      setIsLoading(false);
      setError("Login failed. Please check your network connection.");
      throw err;
    }
  };

  const register = async (data) => {
    setIsLoading(true);
    setError(null);
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log("Registering with data:", data);

      // MOCK: Simulate a successful registration and set the new user
      setUser(data);
      setIsLoading(false);
      return { success: true };
    } catch (err) {
      setIsLoading(false);
      setError("Registration failed. Please check your network connection.");
      throw err;
    }
  };
  
  const logout = () => {
    setUser(null);
  };

  return { login, register, logout, isLoading, error, user };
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


// --- Dashboard Component ---
const DashboardPage = () => {
    const { user, logout } = useAuthStore();
    const { navigate } = useRouter();

    const handleLogout = () => {
        logout();
        navigate("/login");
    }

    const getGreetingByRole = (role) => {
        switch (role) {
            case 'customer':
                return "Xush kelibsiz! Oʻzbekcha taomlar va kiber-delikatlar menyusini ko'rib chiqing!";
            case 'owner':
                return "Restoran egasi, xush kelibsiz! Buyurtmalaringizni boshqarish uchun boshqaruv panelidan foydalaning.";
            case 'courier':
                return "Kurier, xush kelibsiz! Eng yaqin buyurtmalar sizni kutmoqda.";
            default:
                return "Boshqaruv paneliga xush kelibsiz!";
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden text-center text-white">
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative z-10 w-full max-w-3xl mx-4 p-8 bg-gray-900/80 backdrop-blur-lg border border-cyan-500/30 rounded-2xl"
            >
                <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-4">
                    Boshqaruv paneli
                </h1>
                <p className="text-lg sm:text-xl text-gray-300 mb-6">
                    {user ? getGreetingByRole(user.role) : "Loading..."}
                </p>
                <NeonButton onClick={handleLogout} variant="primary">
                    Chiqish
                </NeonButton>
            </motion.div>
        </div>
    );
};


// --- Login Component ---
const LoginPage = () => {
  const [formData, setFormData] = useState({
    email: "",
    username: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [modal, setModal] = useState(null);

  const { login, isLoading, error } = useAuthStore();
  const { navigate } = useRouter();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(formData);
      setModal({ message: "Kirish muvaffaqiyatli!", type: "success" });
      setTimeout(() => navigate("/dashboard"), 2000); // Redirect to dashboard
    } catch (err) {
      console.error("Login failed:", err);
      setModal({ message: "Kirishda xatolik yuz berdi. Iltimos, qayta urinib ko'ring.", type: "error" });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-black">
      <AnimatePresence>
        {modal && <MessageModal message={modal.message} type={modal.type} onClose={() => setModal(null)} />}
      </AnimatePresence>

      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-20 bg-gradient-to-b from-transparent via-cyan-400 to-transparent"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3,
              repeat: Number.POSITIVE_INFINITY,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50, rotateX: -15 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 w-full max-w-md mx-4"
      >
        <div className="bg-gray-900/80 backdrop-blur-lg border border-cyan-500/30 rounded-2xl p-8">
          {/* Logo/Title */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-center mb-8"
          >
            <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-2">
              NeonEats
            </h1>
            <p className="text-gray-400">Ovqat yetkazish kelajagi</p>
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

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-gray-800/50 border border-cyan-500/30 rounded-lg
                           text-white placeholder-gray-500 focus:border-cyan-400 focus:outline-none
                           focus:ring-2 focus:ring-cyan-500/20 transition-all duration-300"
                placeholder="Emailingizni kiriting"
              />
            </motion.div>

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
                className="w-full px-4 py-3 bg-gray-800/50 border border-cyan-500/30 rounded-lg
                           text-white placeholder-gray-500 focus:border-cyan-400 focus:outline-none
                           focus:ring-2 focus:ring-cyan-500/20 transition-all duration-300"
                placeholder="Foydalanuvchi nomingizni kiriting"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <label className="block text-sm font-medium text-gray-300 mb-2">Parol</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-gray-800/50 border border-cyan-500/30 rounded-lg
                            text-white placeholder-gray-500 focus:border-cyan-400 focus:outline-none
                            focus:ring-2 focus:ring-cyan-500/20 transition-all duration-300 pr-12"
                  placeholder="Parolingizni kiriting"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400
                            hover:text-cyan-400 transition-colors duration-200"
                >
                  {showPassword ? "👁️" : "👁️‍🗨️"}
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <NeonButton type="submit" disabled={isLoading} className="w-full" size="lg">
                {isLoading ? <LoadingSpinner size="sm" /> : "Kirish"}
              </NeonButton>
            </motion.div>
          </form>

          {/* Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="mt-6 text-center space-y-2"
          >
            <p className="text-gray-400">
              Hisobingiz yo'qmi?{" "}
              <button
                onClick={() => navigate("/register")}
                className="text-purple-400 hover:text-pink-400 transition-colors duration-200 font-medium"
              >
                Ro'yxatdan o'ting
              </button>
            </p>
          </motion.div>
        </div>

        {/* Decorative Elements */}
        <motion.div
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 20,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
          className="absolute -top-10 -right-10 w-20 h-20 border border-purple-500/30 rounded-full"
        />
        <motion.div
          animate={{
            rotate: -360,
          }}
          transition={{
            duration: 15,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
          className="absolute -bottom-10 -left-10 w-16 h-16 border border-pink-500/30 rounded-full"
        />
      </motion.div>
    </div>
  );
};


// --- Register Component (Copied from previous response) ---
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
      setModal({ message: "Parollar mos kelmadi!", type: "error" });
      return;
    }
    try {
      const { confirmPassword, ...registerData } = formData;
      await register(registerData);
      setModal({ message: "Ro'yxatdan o'tish muvaffaqiyatli!", type: "success" });
      setTimeout(() => navigate("/dashboard"), 2000);
    } catch (err) {
      console.error("Registration failed:", err);
      setModal({ message: "Ro'yxatdan o'tishda xatolik yuz berdi. Iltimos, qayta urinib ko'ring.", type: "error" });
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
            <h1 className="text-4xl font-bold text-neon-purple neon-text mb-2">NeonEats</h1>
            <p className="text-gray-400">Futuristik oziq-ovqat hisobingizni yarating</p>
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
              <label className="block text-sm font-medium text-gray-300 mb-2">Foydalanuvchi nomi</label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-cyber-black/50 border border-neon-purple/30 rounded-lg
                            text-white placeholder-gray-500 focus:border-neon-purple focus:outline-none
                            focus:ring-2 focus:ring-neon-purple/20 transition-all duration-300"
                placeholder="Foydalanuvchi nomini tanlang"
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
                placeholder="Emailingizni kiriting"
              />
            </motion.div>

            {/* Phone */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.45, duration: 0.6 }}
            >
              <label className="block text-sm font-medium text-gray-300 mb-2">Telefon raqami</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-cyber-black/50 border border-neon-purple/30 rounded-lg
                            text-white placeholder-gray-500 focus:border-neon-purple focus:outline-none
                            focus:ring-2 focus:ring-neon-purple/20 transition-all duration-300"
                placeholder="Telefon raqamingizni kiriting"
              />
            </motion.div>

            {/* Role Selection */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <label className="block text-sm font-medium text-gray-300 mb-2">Hisob turi</label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-cyber-black/50 border border-neon-purple/30 rounded-lg
                            text-white focus:border-neon-purple focus:outline-none
                            focus:ring-2 focus:ring-neon-purple/20 transition-all duration-300"
              >
                <option value="customer">Mijoz</option>
                <option value="owner">Restoran egasi</option>
                <option value="courier">Yetkazib beruvchi</option>
              </select>
            </motion.div>

            {/* Password Fields */}
            <div className="grid grid-cols-1 gap-4">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.55, duration: 0.6 }}
              >
                <label className="block text-sm font-medium text-gray-300 mb-2">Parol</label>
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
                    placeholder="Parol yaratish"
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
                <label className="block text-sm font-medium text-gray-300 mb-2">Parolni tasdiqlash</label>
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
                    placeholder="Parolni tasdiqlang"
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
                {isLoading ? <LoadingSpinner size="sm" /> : "Hisob yaratish"}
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
              Hisobingiz bormi?{" "}
              <button
                onClick={() => navigate("/login")}
                className="text-neon-blue hover:text-neon-pink transition-colors duration-200 font-medium"
              >
                Kirish
              </button>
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

// --- Main App component to handle routing ---
const App = () => {
  const { path } = useRouter();
  const { user } = useAuthStore();

  // Redirect to dashboard if user is logged in
  if (user) {
    return <DashboardPage />;
  }

  // A simple switch statement for routing
  switch (path) {
    case "/":
    case "/register":
      return <RegisterPage />;
    case "/login":
      return <LoginPage />;
    default:
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-950 text-white">
          <h2 className="text-2xl">404: Sahifa topilmadi</h2>
          <NeonButton onClick={() => window.location.reload()}>Orqaga qaytish</NeonButton>
        </div>
      );
  }
};

export default App;
