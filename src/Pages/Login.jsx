import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../Contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Login = () => {
  const { login, googleLogin } = useContext(AuthContext);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await login(formData.email, formData.password);
      toast.success("Login successful");
      navigate("/");
    } catch (err) {
      toast.error(err.message || "Invalid credentials");
    }
  };

  const handleGoogle = async () => {
    try {
      await googleLogin();
      toast.success("Logged in with Google");
      navigate("/");
    } catch (err) {
      toast.error(err.message || "Google login failed");
    }
  };

  const handleForgotPassword = () => {
    navigate("/forgot-password", { state: { email: formData.email } });
  };

       useEffect(() => {
              document.title = "Login | JobTrack";
            }, []);

  return (
    <section className="max-w-md mx-auto p-6 rounded-lg shadow-md bg-white mt-10">
      <h2 className="text-3xl font-bold text-center mb-6 text-[#003366]">Welcome Back</h2>
      <form onSubmit={handleLogin} className="space-y-4">
        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          className="w-full p-3 border rounded focus:outline-none focus:ring-2 focus:ring-[#003366]"
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          className="w-full p-3 border rounded focus:outline-none focus:ring-2 focus:ring-[#003366]"
          required
        />
        <div className="text-right text-sm">
          <button
            type="button"
            onClick={handleForgotPassword}
            className="text-[#003366] hover:underline"
          >
            Forgot Password?
          </button>
        </div>
        <button
          type="submit"
          className="w-full bg-[#003366] hover:bg-[#005599] text-white p-3 rounded transition"
        >
          Login
        </button>
        <button
          type="button"
          onClick={handleGoogle}
          className="w-full bg-[#003366] hover:bg-[#005599] text-white p-3 rounded transition"
        >
          Login with Google
        </button>
      </form>
      <div className="text-center mt-4 text-sm">
        Don’t have an account?{" "}
        <a
          href="/register"
          className="text-[#003366] font-medium hover:underline"
        >
          Register here
        </a>
      </div>
    </section>
  );
};

export default Login;
