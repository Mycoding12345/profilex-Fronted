'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import styles from './SigninForm.module.css';
import { loginUser } from '../utils/api';
import { FiEye, FiEyeOff } from 'react-icons/fi'; // ✅ Import eye icons

export default function SigninForm() {
  const router = useRouter();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);

  // ✅ Message State
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error' | ''>('');

  // ✅ Password show/hide toggle
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);
      setMessage('');
      setMessageType('');

      const payload = {
        email: username,
        password: password,
      };

      const res = await loginUser(payload);

      // ✅ Success Message
      setMessage(res.message || 'Login successful');
      setMessageType('success');

      // ✅ Store Token
      if (res.token) {
        localStorage.setItem('token', res.token);
      }

      // ✅ Store User Data
      if (res.user) {
        localStorage.setItem('user', JSON.stringify(res.user));
      }

      // Remember Me Flag
      if (rememberMe) {
        localStorage.setItem('rememberMe', 'true');
      } else {
        localStorage.removeItem('rememberMe');
      }

      // ✅ Redirect after delay
      setTimeout(() => {
        router.push('/dashboard');
      }, 1500);

    } catch (error: any) {
      setMessage(error?.message || 'Something went wrong. Please try again.');
      setMessageType('error');
    } finally {
      setLoading(false);
    }
  };

  const handleSocialLogin = (provider: string) => {
    console.log(`Login with ${provider}`);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.logo}>
          <span className={styles.logoBlue}>P</span>
          <span className={styles.logoBlack}>rofilex</span>
          <span className={styles.logoGreen}>.</span>
        </div>
      </div>

      <form className={styles.form} onSubmit={handleSubmit}>
        {/* ✅ Message UI */}
        {message && (
          <div
            className={`${styles.message} ${
              messageType === 'success' ? styles.success : styles.error
            }`}
          >
            {message}
          </div>
        )}

        {/* Email */}
        <div className={styles.formGroup}>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter your email"
            className={styles.input}
            required
          />
        </div>

        {/* Password with show/hide */}
        <div className={styles.formGroup} style={{ position: 'relative' }}>
          <input
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            className={styles.input}
            required
          />
          {/* ✅ Eye icon toggle */}
          <span
            onClick={() => setShowPassword(!showPassword)}
            style={{
              position: 'absolute',
              right: '10px',
              top: '50%',
              transform: 'translateY(-50%)',
              cursor: 'pointer',
              color: '#555',
            }}
          >
            {showPassword ? <FiEye size={20} /> : <FiEyeOff size={20} />}
          </span>
        </div>

        {/* Options */}
        <div className={styles.options}>
          <div className={styles.remember}>
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className={styles.checkbox}
            />
            <label className={styles.rememberLabel}>Remember me</label>
          </div>

          <a href="/forgot-password" className={styles.forgot}>
            Forgot password?
          </a>
        </div>

        {/* Button */}
        <button type="submit" className={styles.button} disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>

        {/* Divider */}
        <div className={styles.divider}>
          <span className={styles.dividerText}>OR LOGIN WITH</span>
        </div>

        {/* Social */}
        <div className={styles.social}>
          <button
            type="button"
            className={`${styles.socialBtn} ${styles.google}`}
            onClick={() => handleSocialLogin('Google')}
          >
            G
          </button>

          <button
            type="button"
            className={`${styles.socialBtn} ${styles.facebook}`}
            onClick={() => handleSocialLogin('Facebook')}
          >
            f
          </button>

          <button
            type="button"
            className={`${styles.socialBtn} ${styles.linkedin}`}
            onClick={() => handleSocialLogin('LinkedIn')}
          >
            in
          </button>
        </div>

        {/* Signup */}
        <div className={styles.signup}>
          Not a member?
          <span
            onClick={() => router.push('/auth/signup')}
            className={styles.signupLink}
          >
            Sign up
          </span>
        </div>
      </form>
    </div>
  );
}
