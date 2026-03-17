import { useState } from "react";
import { motion } from "framer-motion";
import { MessageSquare, AlertCircle } from "lucide-react";
import API from "../../api/api.ts"
import { Link } from "react-router-dom";
interface LoginPageProps {
  onLogin: () => void;
}

const LoginPage = ({ onLogin }: LoginPageProps) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const res = await API.post("/auth/login", {
        email,
        password
      });

      console.log("Login success:", res.data);

      onLogin();
    } catch (err: any) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-svh bg-echo-surface-deep flex items-center justify-center p-6">
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
        className="w-full max-w-[400px] space-y-8"
      >
        <div className="space-y-2 text-center">
          <div className="h-12 w-12 bg-echo-indigo rounded-xl mx-auto mb-6 flex items-center justify-center shadow-2xl shadow-echo-indigo/20">
            <MessageSquare className="text-primary-foreground" size={22} />
          </div>
          <h1 className="text-2xl font-bold text-echo-text-primary tracking-tight">
            Welcome back to chat
          </h1>
          <p className="text-echo-text-muted text-sm">
            Enter your credentials to access your workspace.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold uppercase tracking-wider text-echo-text-muted ml-1">
              Email ID
            </label>
            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-secondary border border-echo-border-medium rounded-lg px-4 py-2.5 text-echo-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-echo-indigo/50 transition-all placeholder:text-echo-text-timestamp"
              placeholder="priya@gmail.com"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold uppercase tracking-wider text-echo-text-muted ml-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-secondary border border-echo-border-medium rounded-lg px-4 py-2.5 text-echo-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-echo-indigo/50 transition-all placeholder:text-echo-text-timestamp"
              placeholder="123456"
            />
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 text-destructive text-sm bg-destructive/10 px-3 py-2 rounded-lg"
            >
              <AlertCircle size={14} />
              {error}
            </motion.div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-echo-indigo hover:bg-echo-indigo-glow text-primary-foreground font-semibold py-2.5 rounded-lg shadow-lg shadow-echo-indigo/20 transition-all active:scale-[0.98] mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="h-4 w-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                Signing in...
              </span>
            ) : (
              "Sign In"
            )}
          </button>

          <div className="relative my-4">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-echo-border-medium" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-echo-surface-deep px-2 text-echo-text-muted">Or continue with</span>
            </div>
          </div>

          <button
            type="button"
            className="w-full flex items-center justify-center gap-3 bg-secondary border border-echo-border-medium hover:bg-echo-border-medium/30 text-echo-text-primary font-medium py-2.5 rounded-lg transition-all active:scale-[0.98]"
            onClick={() => {
              window.location.href = "http://localhost:4000/auth/google";
            }}
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            Google
          </button>

          <p className="text-center text-echo-text-timestamp text-xs mt-4">
            Forgot your password?{" "}
            <span className="text-echo-indigo cursor-pointer hover:underline">
              Reset it
            </span>
          </p>
          <p style={{ marginTop: "10px" }}>
            Don't have an account? <Link to="/register">Create account</Link>
          </p>
        </form>
      </motion.div>
    </div>
  );
};

export default LoginPage;
