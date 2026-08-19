"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import { useRouter } from "next/navigation";
import styles from "./SignupForm.module.css";
import { signupUser } from "../utils/api.js";
import { FiEye, FiEyeOff } from "react-icons/fi"; // ✅ Eye icons

export default function SignupForm() {
  const router = useRouter();

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error" | "">("");

  // ✅ Password show/hide toggle
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    setMessage("");
    setMessageType("");

    // ✅ Validation
    if (!formData.name || !formData.email || !formData.password) {
      setMessage("All fields are required");
      setMessageType("error");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setMessage("Passwords do not match");
      setMessageType("error");
      return;
    }

    try {
      setLoading(true);

      const payload = { ...formData };

      const res = await signupUser(payload);

      // ✅ Success Message
      setMessage(res.message || "Signup successful");
      setMessageType("success");

      // Reset form
      setFormData({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });

      // Redirect after delay
      setTimeout(() => {
        router.push("/auth/login");
      }, 1500);

    } catch (error: any) {
      setMessage(error?.message || "Signup failed. Please try again.");
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  const handleSocialLogin = (provider: string) => {
    console.log(`Login with ${provider}`);
  };

  return (
    <div className={styles.container}>
      <div className={styles.overlay}></div>

      <div className={styles.card}>
        <div className={styles.logo}>
          <span className={styles.logoBlue}>P</span>
          <span className={styles.logoBlack}>rofilex</span>
          <span className={styles.logoGreen}>.</span>
        </div>

        <form onSubmit={handleSubmit}>
          {/* ✅ Message UI */}
          {message && (
            <div
              className={`${styles.message} ${
                messageType === "success" ? styles.success : styles.error
              }`}
            >
              {message}
            </div>
          )}

          <div className={styles.formGrid}>
            {/* Name */}
            <input
              type="text"
              name="name"
              placeholder="Enter Username"
              className={styles.inputField}
              value={formData.name}
              onChange={handleChange}
            />

            {/* Email */}
            <input
              type="email"
              name="email"
              placeholder="Enter Email"
              className={styles.inputField}
              value={formData.email}
              onChange={handleChange}
            />

            {/* Password */}
            <div style={{ position: "relative" }}>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter Password"
                className={styles.inputField}
                value={formData.password}
                onChange={handleChange}
              />
              <span
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: "absolute",
                  right: "10px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  cursor: "pointer",
                  color: "#555",
                }}
              >
                {showPassword ? <FiEye size={20} /> : <FiEyeOff size={20} />}
              </span>
            </div>

            {/* Confirm Password */}
            <div style={{ position: "relative" }}>
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                placeholder="Re-enter Password"
                className={styles.inputField}
                value={formData.confirmPassword}
                onChange={handleChange}
              />
              <span
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
                style={{
                  position: "absolute",
                  right: "10px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  cursor: "pointer",
                  color: "#555",
                }}
              >
                {showConfirmPassword ? (
                  <FiEye size={20} />
                ) : (
                  <FiEyeOff size={20} />
                )}
              </span>
            </div>
          </div>

          {/* Privacy */}
          <div className={styles.privacyWrapper}>
            <div className={styles.radioCircle}></div>
            <span>
              I agree with{" "}
              <span className={styles.link}>privacy policy</span>
            </span>
          </div>

          {/* Button */}
          <button
            type="submit"
            className={styles.signupBtn}
            disabled={loading}
          >
            {loading ? "Signing up..." : "Sign up"}
          </button>
        </form>

        {/* Divider */}
        <div className={styles.dividerWrapper}>
          <div className={styles.line}></div>
          <span className={styles.dividerText}>OR SIGNUP WITH</span>
          <div className={styles.line}></div>
        </div>

        {/* Social */}
        <div className={styles.social}>
          <button
            type="button"
            className={`${styles.socialBtn} ${styles.google}`}
            onClick={() => handleSocialLogin("Google")}
          >
            G
          </button>

          <button
            type="button"
            className={`${styles.socialBtn} ${styles.facebook}`}
            onClick={() => handleSocialLogin("Facebook")}
          >
            f
          </button>

          <button
            type="button"
            className={`${styles.socialBtn} ${styles.linkedin}`}
            onClick={() => handleSocialLogin("LinkedIn")}
          >
            in
          </button>
        </div>

        {/* Footer */}
        <p className={styles.footerText}>
          Already you have an account?{" "}
          <span
            className={styles.loginLink}
            onClick={() => router.push("/auth/login")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}
