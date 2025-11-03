import React, { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isFocused, setIsFocused] = useState({ email: false, password: false });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      alert("Please enter a valid email address");
      return;
    }

    if (!password.trim()) {
      alert("Please enter your password");
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      alert("Login successful!");
    }, 2000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-purple-900 text-white overflow-hidden relative p-4">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-indigo-900/20"></div>
      
      {/* Floating Background Orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-indigo-600/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
      <div className="absolute top-1/2 right-1/3 w-48 h-48 bg-pink-600/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>

      {/* Main Login Card */}
      <div className="relative bg-gray-900/40 p-8 rounded-3xl shadow-2xl w-full max-w-md backdrop-blur-xl border border-gray-700/50 z-10 transform transition-all duration-500 hover:scale-[1.02] hover:shadow-purple-500/20">
        {/* Multi-layer Glow Effects */}
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-20 blur-xl"></div>
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 opacity-10 blur-lg"></div>
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 opacity-5 blur-md"></div>

        <div className="relative z-20">
          {/* Animated Title */}
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">
              Welcome Back
            </h2>
            <p className="text-gray-400 mt-2">Sign in to your account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Input */}
            <div className="relative group">
              <label className="block text-sm mb-3 font-medium text-gray-300">Email</label>
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className={`w-full px-4 py-3 bg-gray-800/50 border-2 rounded-xl transition-all duration-300 focus:outline-none ${
                    isFocused.email 
                      ? 'border-indigo-400 shadow-lg shadow-indigo-500/20 scale-[1.02]' 
                      : 'border-gray-600 group-hover:border-purple-500/50'
                  }`}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setIsFocused(prev => ({ ...prev, email: true }))}
                  onBlur={() => setIsFocused(prev => ({ ...prev, email: false }))}
                />
                <div className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-indigo-400 to-purple-400 transition-all duration-300 ${
                  isFocused.email ? 'w-full' : 'w-0'
                }`}></div>
              </div>
            </div>

            {/* Password Input */}
            <div className="relative group">
              <label className="block text-sm mb-3 font-medium text-gray-300">Password</label>
              <div className="relative">
                <input
                  type="password"
                  placeholder="Enter your password"
                  className={`w-full px-4 py-3 bg-gray-800/50 border-2 rounded-xl transition-all duration-300 focus:outline-none ${
                    isFocused.password 
                      ? 'border-indigo-400 shadow-lg shadow-indigo-500/20 scale-[1.02]' 
                      : 'border-gray-600 group-hover:border-purple-500/50'
                  }`}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setIsFocused(prev => ({ ...prev, password: true }))}
                  onBlur={() => setIsFocused(prev => ({ ...prev, password: false }))}
                />
                <div className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 transition-all duration-300 ${
                  isFocused.password ? 'w-full' : 'w-0'
                }`}></div>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-3 cursor-pointer group">
                <div className={`relative w-5 h-5 rounded border-2 transition-all duration-300 ${
                  rememberMe 
                    ? 'bg-indigo-500 border-indigo-500 scale-110' 
                    : 'bg-gray-800 border-gray-600 group-hover:border-purple-500'
                }`}>
                  {rememberMe && (
                    <div className="absolute inset-0 flex items-center justify-center text-white text-xs">
                      ✓
                    </div>
                  )}
                </div>
                <span className="text-gray-300 group-hover:text-white transition-colors">Remember me</span>
              </label>
              <a href="#" className="text-indigo-400 hover:text-indigo-300 transition-colors duration-300 hover:underline">
                Forgot password?
              </a>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600 transform transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-purple-500/30 disabled:opacity-50 disabled:scale-100 disabled:shadow-none relative overflow-hidden group"
            >
              {/* Shimmer Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
              
              <span className="relative font-semibold text-lg">
                {isLoading ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Authenticating...
                  </div>
                ) : (
                  "Login Now"
                )}
              </span>
            </button>
          </form>

          {/* Sign Up Link */}
          <p className="text-center text-sm mt-8 text-gray-400">
            Don't have an account?{" "}
            <a href="#" className="text-indigo-400 hover:text-indigo-300 transition-colors duration-300 font-semibold hover:underline">
              Sign up now
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}