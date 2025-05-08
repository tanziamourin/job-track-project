import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../Contexts/AuthContext";
import { useNavigate } from "react-router";
import toast from "react-hot-toast";
import registerImg from "../assets/undraw_forms_1ciz.png"; 

const Register = () => {
  const { register, googleLogin } = useContext(AuthContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
    photo: "",
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleRegister = async (e) => {
    e.preventDefault();
    const { name, email, password, confirm, photo } = formData;

    if (password !== confirm) {
      toast.error("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    if (!/[A-Z]/.test(password)) {
      toast.error("Password must contain at least one uppercase letter");
      return;
    }

    if (!/[a-z]/.test(password)) {
      toast.error("Password must contain at least one lowercase letter");
      return;
    }

    try {
      await register(email, password, name, photo);
      toast.success("Registration successful!");
      navigate("/");
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleGoogle = async () => {
    try {
      await googleLogin();
      toast.success("Logged in with Google");
      navigate("/");
    } catch (err) {
      toast.error(err.message);
    }
  };

  useEffect(() => {
    document.title = "Register | JobTrack";
  }, []);

  return (
    <section className="flex justify-center items-center mt-10 px-4">
      <div className="shadow-md rounded-lg overflow-hidden max-w-5xl w-full flex flex-col md:flex-row">
        {/* Image Section */}
        <div className="flex items-center justify-center p-6">
          <img
            src={registerImg} 
            alt="Register Illustration"
            className="w-full h-auto rounded-2xl max-w-sm"
          />
        </div>

        {/* Form Section */}
        <div className="p-8 w-full md:w-1/2">
          <h2 className="text-3xl font-bold text-center mb-6 text-[#003366]">
            Create Account
          </h2>
          <form onSubmit={handleRegister} className="space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              onChange={handleChange}
              className="w-full p-3 border-b-4 rounded focus:outline-none focus:ring-2 focus:ring-[#003366]"
              required
            />
            <input
              type="text"
              name="photo"
              placeholder="Photo URL"
              onChange={handleChange}
              className="w-full p-3 border-b-4 rounded focus:outline-none focus:ring-2 focus:ring-[#003366]"
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              onChange={handleChange}
              className="w-full p-3 border-b-4 rounded focus:outline-none focus:ring-2 focus:ring-[#003366]"
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleChange}
              className="w-full p-3 border-b-4 rounded focus:outline-none focus:ring-2 focus:ring-[#003366]"
              required
            />
            <input
              type="password"
              name="confirm"
              placeholder="Confirm Password"
              onChange={handleChange}
              className="w-full p-3 border-b-4 rounded focus:outline-none focus:ring-2 focus:ring-[#003366]"
              required
            />
            <button
              type="submit"
              className="w-full bg-[#003366] hover:bg-[#005599] text-white p-3 rounded transition"
            >
              Register
            </button>
            <button
              type="button"
              onClick={handleGoogle}
              className="w-full bg-[#003366] hover:bg-[#005599] text-white p-3 rounded transition"
            >
              Sign up with Google
            </button>
          </form>
          <div className="text-center mt-4 text-sm">
            Already have an account?{" "}
            <a
              href="/login"
              className="text-[#003366] font-medium hover:underline"
            >
              Login here
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Register;
