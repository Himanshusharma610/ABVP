import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import toast from "react-hot-toast";
import { HiOutlineShieldCheck, HiOutlineLockClosed } from "react-icons/hi";

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  
  // Captcha State
  const [captcha, setCaptcha] = useState({ num1: 0, num2: 0 });
  const [captchaInput, setCaptchaInput] = useState("");

  // Initialize Captcha
  useEffect(() => {
    generateCaptcha();
  }, []);

  function generateCaptcha() {
    setCaptcha({
      num1: Math.floor(Math.random() * 10) + 1,
      num2: Math.floor(Math.random() * 10) + 1,
    });
    setCaptchaInput("");
  }
  
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    // Verify Captcha
    if (parseInt(captchaInput) !== captcha.num1 + captcha.num2) {
      toast.error("Incorrect security answer");
      generateCaptcha();
      return;
    }

    setLoading(true);

    try {
      await login(username, password);
      toast.success("Login successful");
      navigate("/admin/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-full px-4 sm:px-6 lg:px-8 py-16 min-h-[70vh] flex flex-col items-center justify-center gap-10 md:gap-16 overflow-hidden">
      {/* Prominent Title */}
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-gray-900 tracking-tight text-center w-full shrink-0">
        ADMIN PORTAL
      </h1>

      <div className="bg-white max-w-xl w-full rounded-2xl border border-gray-200 shadow-2xl p-16 z-10 relative">
        <div className="text-center mb-12">
          <div className="w-24 h-24 rounded-xl bg-blue-50 flex items-center justify-center mx-auto mb-6">
            <HiOutlineShieldCheck className="w-12 h-12 text-blue-600" />
          </div>
          <p className="text-gray-500 text-xl font-medium">Sign in to manage grievances</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div>
            <label className="block text-base font-bold text-gray-700 mb-3">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="w-full px-6 py-5 rounded-lg border border-gray-300 text-gray-900 text-xl focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
              placeholder="Enter admin username"
            />
          </div>

          <div>
            <label className="block text-base font-bold text-gray-700 mb-3">
              Password
            </label>
            <div className="relative">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full pl-6 pr-14 py-5 rounded-lg border border-gray-300 text-gray-900 text-xl focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
                placeholder="••••••••"
              />
              <HiOutlineLockClosed className="absolute right-5 top-5 w-7 h-7 text-gray-400" />
            </div>
          </div>

          {/* Captcha Section */}
          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 mt-4 shadow-sm">
            <label className="block text-base font-bold text-gray-700 mb-4">
              Security Question: What is <span className="font-extrabold text-2xl text-blue-600 mx-2">{captcha.num1} + {captcha.num2}</span>?
            </label>
            <input
              type="number"
              required
              value={captchaInput}
              onChange={(e) => setCaptchaInput(e.target.value)}
              className="w-full px-6 py-5 rounded-lg border border-gray-300 text-gray-900 text-xl focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
              placeholder="Enter answer"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-5 rounded-lg bg-blue-600 text-white font-extrabold text-2xl hover:bg-blue-700 disabled:opacity-50 mt-8 flex items-center justify-center transition-colors shadow-md hover:shadow-lg"
          >
            {loading ? (
              <div className="w-8 h-8 rounded-full border-4 border-white/30 border-t-white animate-spin" />
            ) : (
              "Sign In"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
