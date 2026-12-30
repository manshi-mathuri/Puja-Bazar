
import { useState } from "react";

function Signup({ onLoginClick }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("https://puja-bazar.onrender.com/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Signup failed");
      }

      alert("Account created successfully! Please login.");
      onLoginClick();
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-orange-50 px-4 py-12">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl md:grid-cols-2">

        {/* Welcome Section */}
        <div className="flex flex-col items-center justify-center bg-gradient-to-br from-orange-500 to-orange-700 px-8 py-12 text-center text-white md:px-10">
          <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-white/20 text-6xl">
            🪔
          </div>

          <h1 className="text-3xl font-bold sm:text-4xl">
            Join Puja Bazar!
          </h1>

          <p className="mt-5 max-w-sm text-sm leading-7 text-orange-50 sm:text-base">
            Create your account and discover everything you need
            for your puja and festive celebrations.
          </p>

          <div className="mt-8 rounded-xl border border-white/30 bg-white/10 px-5 py-3">
            <p className="text-sm font-medium">
              🙏 Your devotion, our essentials
            </p>
          </div>
        </div>

        {/* Signup Form */}
        <div className="flex items-center justify-center px-6 py-10 sm:px-10">
          <form onSubmit={handleSignup} className="w-full max-w-md">

            <p className="font-semibold uppercase tracking-widest text-orange-600">
              Create Account
            </p>

            <h2 className="mt-2 text-3xl font-bold text-orange-950">
              Sign Up
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Fill in your details to get started.
            </p>

            {/* Full Name */}
            <div className="mt-7">
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Full Name
              </label>

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                required
                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
              />
            </div>

            {/* Email */}
            <div className="mt-5">
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Email Address
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
              />
            </div>

            {/* Password */}
            <div className="mt-5">
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Password
              </label>

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
                required
                minLength={6}
                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
              />

              <p className="mt-2 text-xs text-gray-400">
                Password must be at least 6 characters.
              </p>
            </div>

            {/* Signup Button */}
            <button
              type="submit"
              disabled={loading}
              className="mt-7 w-full rounded-xl bg-orange-600 py-3.5 font-bold text-white transition duration-300 hover:bg-orange-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Creating Account..." : "Create My Account →"}
            </button>

            {/* Login Link */}
            <p className="mt-7 text-center text-sm text-gray-600">
              Already have an account?{" "}
              <button
                type="button"
                onClick={onLoginClick}
                className="font-bold text-orange-600 hover:text-orange-800 hover:underline"
              >
                Login
              </button>
            </p>

          </form>
        </div>
      </div>
    </section>
  );
}

export default Signup;
