import { useState } from "react";
import axios from "axios";
import "./Auth.css";
import StudentDataProvider from "../../utils/useStudentDataProvider";

const SignUp = () => {
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [otpDigits, setOtpDigits] = useState(new Array(6).fill("")); // <-- Added
  const [loading, setLoading] = useState(false);

  const API = import.meta.env.VITE_API_URL;

  const handleOtpChange = (element, index) => {
    if (isNaN(element.value)) return false;

    const newOtpDigits = [...otpDigits];
    newOtpDigits[index] = element.value;
    setOtpDigits(newOtpDigits);
    setOtp(newOtpDigits.join(""));

    // Focus next input
    if (element.nextSibling && element.value !== "") {
      element.nextSibling.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !e.target.value && e.target.previousSibling) {
      e.target.previousSibling.focus();
    }
  };

  // Step 1: Send OTP
  const handleSendOtp = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await axios.post(`${API}/auth/signup/send-otp`, { email });
      // alert(res.data.message);
      setStep(2);
    } catch (err) {
      alert(err.response?.data?.message || "Error sending OTP");
    } finally {
      setLoading(false);
    }
  };

  // Step 2: Verify OTP + Register
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await axios.post(`${API}/auth/signup/verify`, {
        name,
        email,
        otp,
        password,
      });

      // Store in localStorage
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("student", JSON.stringify(res.data.student));
      // StudentDataProvider()

      window.location.href = "/";
    } catch (err) {
      alert(err.response?.data?.message || "Error verifying OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">Sign Up for CollegeConnect</h2>
        <p className="auth-subtitle">Join us to find your dream college!</p>

        <form
          className="auth-form"
          onSubmit={step === 1 ? handleSendOtp : handleVerifyOtp}
        >
          {step === 1 && (
            <>
              <div className="auth-field">
                <label htmlFor="name" className="auth-label">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="auth-input"
                  placeholder="Enter your full name"
                  required
                />
              </div>
              <div className="auth-field">
                <label htmlFor="email" className="auth-label">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="auth-input"
                  placeholder="Enter your email"
                  required
                />
              </div>
              <div className="auth-field">
                <label htmlFor="password" className="auth-label">
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="auth-input"
                  placeholder="Create a password"
                  required
                />
              </div>
              <button type="submit" className="auth-button" disabled={loading}>
                {loading ? "Sending..." : "Send OTP"}
              </button>
            </>
          )}

          {step === 2 && (
            <>
              <div className="auth-field">
                <label htmlFor="otp" className="auth-label">
                  Enter OTP
                </label>
                <div className="auth-otp-container">
                  {otpDigits.map((data, index) => (
                    <input
                      key={index}
                      type="text"
                      className="auth-otp-input"
                      value={data}
                      onChange={(e) => handleOtpChange(e.target, index)}
                      onKeyDown={(e) => handleKeyDown(e, index)}
                      maxLength="1"
                    />
                  ))}
                </div>
              </div>
              <button type="submit" className="auth-button" disabled={loading}>
                {loading ? "Verifying..." : "Verify & Sign Up"}
              </button>
            </>
          )}
        </form>

        <p className="auth-footer">
          Already have an account?{" "}
          <a href="/signin" className="auth-link">
            Sign In
          </a>
        </p>
      </div>
    </div>
  );
};

export default SignUp;
