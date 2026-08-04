import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import AuthLayout from "@/layouts/AuthLayout";
import Input from "@/components/ui/Input";
import PasswordInput from "@/components/ui/PasswordInput";
import Button from "@/components/ui/Button";

import { loginUser } from "@/services/authService";

function Login() {

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });

  const handleChange = (e) => {

    const { name, value, checked, type } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? checked
          : value,
    }));
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    setError("");

    try {

      setLoading(true);

      const response = await loginUser({
        email: formData.email,
        password: formData.password,
      });

      localStorage.setItem(
        "access_token",
        response.access_token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(response.user)
      );

      switch (response.user.role) {

        case "administrator":
          navigate("/admin");
          break;

        case "manufacturer":
          navigate("/manufacturer");
          break;

        case "recycler":
          navigate("/recycler");
          break;

        case "manager":
          navigate("/manager");
          break;

        default:
          navigate("/");
      }

    } catch (err) {

      setError(
        err.response?.data?.detail ||
        "Login failed."
      );

    } finally {

      setLoading(false);

    }
  };

  return (

    <AuthLayout>

      <form
        className="space-y-6"
        onSubmit={handleSubmit}
        >
        {/* Header */}
        <div className="text-center">
          <h2 className="text-2xl font-extrabold tracking-tight text-text-primary">
            Welcome Back
          </h2>

          <p className="mt-1.5 text-sm text-text-secondary">
            Sign in to access your workspace
          </p>
        </div>

        {/* Email */}
        <Input
          id="email"
          name="email"
          type="email"
          label="Email Address"
          placeholder="name@company.com"
          autoComplete="email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        {/* Password */}
        <PasswordInput
          id="password"
          name="password"
          label="Password"
          placeholder="Enter your password"
          autoComplete="current-password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        {/* Remember Me + Forgot Password */}
        <div className="flex items-center justify-between">

          <label className="flex items-center gap-2 text-sm text-text-secondary cursor-pointer select-none">
            <input
              type="checkbox"
              name="rememberMe"
              checked={formData.rememberMe}
              onChange={handleChange}
              className="w-4 h-4 rounded border-border-custom text-primary focus:ring-primary/20 accent-primary cursor-pointer"
            />

            Remember Me
          </label>

          <Link
            to="/forgot-password"
            className="text-sm font-semibold text-primary hover:text-primary-dark transition-colors"
          >
            Forgot Password?
          </Link>

        </div>

        {/* Error Message */}
        {error && (
          <div className="rounded-xl px-4 py-3 text-sm font-semibold bg-danger/10 text-danger border border-danger/20 animate-pulse">
            {error}
          </div>
        )}

        {/* Login Button */}
        <Button
          type="submit"
          disabled={loading}
          className="w-full py-3.5 bg-gradient-to-r from-primary to-secondary hover:from-primary-light hover:to-primary text-white font-bold rounded-xl shadow-md shadow-primary/10 hover:shadow-primary/20 hover:scale-[1.01] active:scale-[0.99] transition-all duration-200"
        >
          {loading ? "Signing In..." : "Login"}
        </Button>

        {/* Register Link */}
        <div className="text-center text-sm">
          <span className="text-text-secondary">
            Don't have an account?
          </span>

          <Link
            to="/register"
            className="ml-2 font-bold text-primary hover:text-primary-dark transition-colors"
          >
            Register
          </Link>
        </div>

      </form>

    </AuthLayout>
  );
}

export default Login;