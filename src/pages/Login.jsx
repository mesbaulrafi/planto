import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Container from "../components/Container";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

const Login = () => {
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const { login, register } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const adminRequired = location.state?.adminRequired;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (mode === "register" && password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      if (mode === "register") {
        const res = register({ name, email, password });
        setIsSubmitting(false);
        if (!res.ok) {
          setError(res.error);
          return;
        }
        showToast("Account created! Welcome to Planto.", "success");
        navigate("/account");
      } else {
        const res = login({ email, password });
        setIsSubmitting(false);
        if (!res.ok) {
          setError(res.error);
          return;
        }
        showToast("Signed in successfully!", "success");
        navigate(res.role === "admin" ? "/admin" : "/account");
      }
    }, 350);
  };

  return (
    <Container className="pt-28 pb-16 text-white">
      <div className="max-w-md mx-auto border-2 border-white/10 rounded-[35px] bg-white/5 backdrop-blur-md p-7 sm:p-9">
        <div className="grid grid-cols-2 gap-2 bg-white/5 p-1.5 rounded-2xl mb-6 border border-white/10">
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setError("");
            }}
            className={`py-2.5 rounded-xl font-medium transition-colors cursor-pointer ${
              mode === "login"
                ? "bg-white text-black"
                : "text-white/75 hover:text-white"
            }`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("register");
              setError("");
            }}
            className={`py-2.5 rounded-xl font-medium transition-colors cursor-pointer ${
              mode === "register"
                ? "bg-white text-black"
                : "text-white/75 hover:text-white"
            }`}
          >
            Register
          </button>
        </div>

        <h1 className="text-2xl sm:text-3xl font-semibold mb-2">
          {mode === "login" ? "Welcome Back" : "Create Account"}
        </h1>
        <p className="text-sm text-white/65 mb-6">
          {mode === "login"
            ? "Sign in to view your orders, saved addresses, and wishlist."
            : "Join Planto to manage your plants, orders, and addresses."}
        </p>

        {adminRequired && (
          <p className="mb-4 text-sm text-amber-200 bg-amber-500/10 border border-amber-400/30 rounded-xl px-4 py-2.5">
            Admin login is required to access the Admin Dashboard.
          </p>
        )}

        {error && (
          <p className="mb-4 text-sm text-red-300 bg-red-500/10 border border-red-400/30 rounded-xl px-4 py-2.5">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "register" && (
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full Name"
              required
              className="w-full bg-white/10 border border-white/15 rounded-2xl px-4 py-3 text-white placeholder:text-white/50 outline-none focus:border-emerald-400"
            />
          )}
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email Address"
            required
            className="w-full bg-white/10 border border-white/15 rounded-2xl px-4 py-3 text-white placeholder:text-white/50 outline-none focus:border-emerald-400"
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            required
            className="w-full bg-white/10 border border-white/15 rounded-2xl px-4 py-3 text-white placeholder:text-white/50 outline-none focus:border-emerald-400"
          />
          {mode === "register" && (
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm Password"
              required
              className="w-full bg-white/10 border border-white/15 rounded-2xl px-4 py-3 text-white placeholder:text-white/50 outline-none focus:border-emerald-400"
            />
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-white text-black font-semibold py-3 rounded-2xl hover:bg-white/90 transition-colors cursor-pointer mt-2 disabled:opacity-60"
          >
            {isSubmitting
              ? "Please wait..."
              : mode === "login"
              ? "Login"
              : "Create Account"}
          </button>
        </form>

        {mode === "login" && (
          <p className="mt-5 text-xs text-center text-white/55">
            Admin demo: <span className="text-white/80">admin@planto.com</span> /{" "}
            <span className="text-white/80">admin123</span>
          </p>
        )}
      </div>
    </Container>
  );
};

export default Login;
