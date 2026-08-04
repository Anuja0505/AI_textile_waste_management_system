import { useState } from "react";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";

import AuthLayout from "../../../layouts/AuthLayout";
import Input from "../../../components/ui/Input";
import Button from "../../../components/ui/Button";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 800);
  };

  return (
    <AuthLayout>
      {submitted ? (
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 mb-2 animate-bounce-slow">
            <Check className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-extrabold tracking-tight text-text-primary">
            Check Your Email
          </h2>
          <p className="text-sm text-text-secondary">
            We've sent a password reset link to <strong className="text-text-primary">{email}</strong>.
          </p>
          <div className="pt-2">
            <Link
              to="/login"
              className="text-sm font-bold text-primary hover:text-primary-dark transition-colors"
            >
              Back to Login
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Header */}
          <div className="text-center">
            <h2 className="text-2xl font-extrabold tracking-tight text-text-primary">
              Forgot Password?
            </h2>

            <p className="mt-1.5 text-sm text-text-secondary">
              Enter your email address and we'll send you a password reset link.
            </p>
          </div>

          <Input
            id="email"
            name="email"
            label="Email Address"
            type="email"
            placeholder="name@company.com"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <Button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-gradient-to-r from-primary to-secondary hover:from-primary-light hover:to-primary text-white font-bold rounded-xl shadow-md shadow-primary/10 hover:shadow-primary/20 hover:scale-[1.01] active:scale-[0.99] transition-all duration-200"
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </Button>

          <div className="text-center text-sm">
            <span className="text-text-secondary">
              Remember your password?
            </span>

            <Link
              to="/login"
              className="ml-2 font-bold text-primary hover:text-primary-dark transition-colors"
            >
              Back to Login
            </Link>
          </div>
        </form>
      )}
    </AuthLayout>
  );
}

export default ForgotPassword;