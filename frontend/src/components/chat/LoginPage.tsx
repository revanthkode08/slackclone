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
