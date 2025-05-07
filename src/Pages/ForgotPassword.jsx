import { useLocation } from "react-router-dom";
import { useState, useEffect } from "react";


const ForgotPassword = () => {
  const location = useLocation();
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (location.state?.email) {
      setEmail(location.state.email);
    }
  }, [location.state]);

  const handleReset = () => {
    if (!email) {
      alert("Please enter your email.");
      return;
    }

    // Redirect to Gmail for simulation
    window.open("https://mail.google.com", "_blank");
  };

       useEffect(() => {
          document.title = "Forget Password | JobTrack";
        }, []);

  return (
    <section className="max-w-md mx-auto p-4 mt-10">

      <h2 className="text-2xl font-bold mb-4 text-center">Reset Password</h2>
      <div className="space-y-4">
        <input
          type="email"
          placeholder="Enter your email"
          className="w-full p-3 border rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button
          onClick={handleReset}
          className="w-full bg-violet-600 hover:bg-violet-700 text-white p-3 rounded transition"
        >
          Reset Password
        </button>
      </div>
    </section>
  );
};

export default ForgotPassword;
