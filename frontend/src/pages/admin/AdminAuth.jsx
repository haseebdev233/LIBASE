import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, AlertCircle, User, Eye, EyeOff, Shield, KeyRound, Copy, Check, IdCard } from 'lucide-react';
import useAdminAuthStore from '../../store/adminAuthStore';
import styles from './AdminAuth.module.css';

// Password strength calculator
const getPasswordStrength = (password) => {
  if (!password) return { level: 0, label: '', color: '' };
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  if (score <= 1) return { level: 1, label: 'Weak', color: '#DC2626' };
  if (score <= 2) return { level: 2, label: 'Fair', color: '#F59E0B' };
  if (score <= 3) return { level: 3, label: 'Good', color: '#3B82F6' };
  return { level: 4, label: 'Strong', color: '#10B981' };
};

export default function AdminAuth() {
  const [isSignUp, setIsSignUp] = useState(false);
  // Login fields
  const [adminIdInput, setAdminIdInput] = useState('');
  const [password, setPassword] = useState('');
  // Signup fields
  const [secretKey, setSecretKey] = useState('');
  const [adminName, setAdminName] = useState('');
  const [customAdminId, setCustomAdminId] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  // UI state
  const [generatedAdminId, setGeneratedAdminId] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showSecretKey, setShowSecretKey] = useState(false);
  const [copied, setCopied] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});

  const login = useAdminAuthStore((state) => state.login);
  const signup = useAdminAuthStore((state) => state.signup);

  const passwordStrength = getPasswordStrength(password);

  const clearFieldError = useCallback((field) => {
    setFieldErrors(prev => { const n = { ...prev }; delete n[field]; return n; });
  }, []);

  const validateSignupFields = () => {
    const errors = {};
    if (!secretKey.trim()) errors.secretKey = 'Manager Secret Key is required';
    if (!adminName.trim()) errors.adminName = 'Full name is required';
    else if (adminName.trim().length < 2) errors.adminName = 'Name must be at least 2 characters';
    if (!password) errors.password = 'Password is required';
    else if (password.length < 8) errors.password = 'Password must be at least 8 characters';
    if (!confirmPassword) errors.confirmPassword = 'Please confirm your password';
    else if (password !== confirmPassword) errors.confirmPassword = 'Passwords do not match';
    if (customAdminId.trim()) {
      let testId = customAdminId.trim().toUpperCase();
      if (!testId.startsWith('ADM')) testId = 'ADM' + testId;
      if (!/^ADM[A-Z0-9]{3,10}$/i.test(testId)) {
        errors.customAdminId = 'Must be 3-10 alphanumeric characters (ADM prefix auto-added)';
      }
    }
    return errors;
  };

  const validateLoginFields = () => {
    const errors = {};
    if (!adminIdInput.trim()) errors.adminIdInput = 'Admin ID is required';
    if (!password) errors.password = 'Password is required';
    return errors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (isSignUp) {
      const errors = validateSignupFields();
      if (Object.keys(errors).length > 0) {
        setFieldErrors(errors);
        setError(Object.values(errors)[0]);
        return;
      }
      setFieldErrors({});
      setIsLoading(true);

      setTimeout(() => {
        const result = signup(adminName, password, secretKey, customAdminId);
        if (result.success) {
          setGeneratedAdminId(result.adminId || '');
          setSuccess(result.message);
          setPassword('');
          setConfirmPassword('');
          setAdminName('');
          setSecretKey('');
          setCustomAdminId('');
          setFieldErrors({});
        } else {
          setError(result.message);
        }
        setIsLoading(false);
      }, 800);
    } else {
      const errors = validateLoginFields();
      if (Object.keys(errors).length > 0) {
        setFieldErrors(errors);
        setError(Object.values(errors)[0]);
        return;
      }
      setFieldErrors({});
      setIsLoading(true);

      setTimeout(() => {
        const result = login(adminIdInput, password);
        if (result.success) {
          setPassword('');
          setAdminIdInput('');
        } else {
          setError(result.message);
          setPassword('');
        }
        setIsLoading(false);
      }, 800);
    }
  };

  const toggleMode = () => {
    setIsSignUp(!isSignUp);
    setError('');
    setSuccess('');
    setAdminIdInput('');
    setPassword('');
    setConfirmPassword('');
    setAdminName('');
    setSecretKey('');
    setCustomAdminId('');
    setGeneratedAdminId('');
    setFieldErrors({});
    setCopied(false);
  };

  const handleCopyAdminId = async () => {
    try {
      await navigator.clipboard.writeText(generatedAdminId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
      const el = document.createElement('textarea');
      el.value = generatedAdminId;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className={styles.container}>
      {/* Background Elements */}
      <div className={styles.backgroundGradient} />
      <div className={styles.topCircle} />
      <div className={styles.bottomCircle} />
      <div className={styles.middleCircle} />
      <div className={styles.gridPattern} />

      {/* Auth Card */}
      <motion.div
        className={styles.card}
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        {/* Header */}
        <motion.div
          className={styles.cardHeader}
          key={isSignUp ? 'signup-header' : 'login-header'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            className={styles.logoBox}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.1, type: 'spring', stiffness: 100 }}
          >
            <Shield size={30} className={styles.lockIcon} />
          </motion.div>
          <h1 className={styles.title}>LIBASÉ Admin</h1>
          <p className={styles.subtitle}>
            {isSignUp ? 'Register New Admin Account' : 'Welcome Back, Admin'}
          </p>
          {isSignUp && (
            <div className={styles.securityNotice}>
              <KeyRound size={14} />
              <span>Requires Manager Authorization</span>
            </div>
          )}
        </motion.div>

        {/* Form */}
        <AnimatePresence mode="wait">
          <form onSubmit={handleSubmit} className={styles.form} key={isSignUp ? 'signup' : 'login'}>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className={styles.formFields}
            >
              {isSignUp ? (
                <>
                  {/* Manager Secret Key */}
                  <motion.div
                    className={`${styles.inputGroup} ${fieldErrors.secretKey ? styles.inputGroupError : ''}`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <label className={styles.label}>
                      Manager Secret Key
                      <span className={styles.required}>*</span>
                    </label>
                    <div className={styles.inputWrapper}>
                      <KeyRound size={18} className={styles.inputIcon} />
                      <input
                        type={showSecretKey ? 'text' : 'password'}
                        value={secretKey}
                        onChange={(e) => { setSecretKey(e.target.value); clearFieldError('secretKey'); }}
                        placeholder="Enter manager-provided secret key"
                        className={styles.input}
                        disabled={isLoading}
                        autoComplete="off"
                      />
                      <button
                        type="button"
                        className={styles.eyeButton}
                        onClick={() => setShowSecretKey(!showSecretKey)}
                        disabled={isLoading}
                      >
                        {showSecretKey ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                    {fieldErrors.secretKey && (
                      <span className={styles.fieldError}>{fieldErrors.secretKey}</span>
                    )}
                  </motion.div>

                  {/* Full Name */}
                  <motion.div
                    className={`${styles.inputGroup} ${fieldErrors.adminName ? styles.inputGroupError : ''}`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 }}
                  >
                    <label className={styles.label}>
                      Full Name
                      <span className={styles.required}>*</span>
                    </label>
                    <div className={styles.inputWrapper}>
                      <User size={18} className={styles.inputIcon} />
                      <input
                        type="text"
                        value={adminName}
                        onChange={(e) => { setAdminName(e.target.value); clearFieldError('adminName'); }}
                        placeholder="Enter your full name"
                        className={styles.input}
                        disabled={isLoading}
                      />
                    </div>
                    {fieldErrors.adminName && (
                      <span className={styles.fieldError}>{fieldErrors.adminName}</span>
                    )}
                  </motion.div>

                  {/* Custom Admin ID (optional) */}
                  <motion.div
                    className={`${styles.inputGroup} ${fieldErrors.customAdminId ? styles.inputGroupError : ''}`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <label className={styles.label}>
                      Admin ID
                      <span className={styles.optional}>(optional)</span>
                    </label>
                    <div className={styles.inputWrapper}>
                      <IdCard size={18} className={styles.inputIcon} />
                      <input
                        type="text"
                        value={customAdminId}
                        onChange={(e) => { setCustomAdminId(e.target.value.toUpperCase()); clearFieldError('customAdminId'); }}
                        placeholder="Leave blank to auto-generate"
                        className={styles.input}
                        disabled={isLoading}
                      />
                    </div>
                    <span className={styles.fieldHint}>e.g. "AHMED" → ADM-AHMED, or leave blank</span>
                    {fieldErrors.customAdminId && (
                      <span className={styles.fieldError}>{fieldErrors.customAdminId}</span>
                    )}
                  </motion.div>

                  {/* Password */}
                  <motion.div
                    className={`${styles.inputGroup} ${fieldErrors.password ? styles.inputGroupError : ''}`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.25 }}
                  >
                    <label className={styles.label}>
                      Password
                      <span className={styles.required}>*</span>
                    </label>
                    <div className={styles.inputWrapper}>
                      <Lock size={18} className={styles.inputIcon} />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => { setPassword(e.target.value); clearFieldError('password'); }}
                        placeholder="Create a strong password (min 8 chars)"
                        className={styles.input}
                        disabled={isLoading}
                      />
                      <button
                        type="button"
                        className={styles.eyeButton}
                        onClick={() => setShowPassword(!showPassword)}
                        disabled={isLoading}
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                    {password && (
                      <div className={styles.strengthMeter}>
                        <div className={styles.strengthBar}>
                          {[1, 2, 3, 4].map(i => (
                            <div
                              key={i}
                              className={styles.strengthSegment}
                              style={{
                                backgroundColor: i <= passwordStrength.level ? passwordStrength.color : '#e5e5e5',
                              }}
                            />
                          ))}
                        </div>
                        <span
                          className={styles.strengthLabel}
                          style={{ color: passwordStrength.color }}
                        >
                          {passwordStrength.label}
                        </span>
                      </div>
                    )}
                    {fieldErrors.password && (
                      <span className={styles.fieldError}>{fieldErrors.password}</span>
                    )}
                  </motion.div>

                  {/* Confirm Password */}
                  <motion.div
                    className={`${styles.inputGroup} ${fieldErrors.confirmPassword ? styles.inputGroupError : ''}`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <label className={styles.label}>
                      Confirm Password
                      <span className={styles.required}>*</span>
                    </label>
                    <div className={styles.inputWrapper}>
                      <Lock size={18} className={styles.inputIcon} />
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        value={confirmPassword}
                        onChange={(e) => { setConfirmPassword(e.target.value); clearFieldError('confirmPassword'); }}
                        placeholder="Re-enter your password"
                        className={styles.input}
                        disabled={isLoading}
                      />
                      <button
                        type="button"
                        className={styles.eyeButton}
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        disabled={isLoading}
                      >
                        {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                    {confirmPassword && password && confirmPassword === password && (
                      <span className={styles.fieldSuccess}>✓ Passwords match</span>
                    )}
                    {fieldErrors.confirmPassword && (
                      <span className={styles.fieldError}>{fieldErrors.confirmPassword}</span>
                    )}
                  </motion.div>
                </>
              ) : (
                <>
                  {/* Login — Admin ID */}
                  <motion.div
                    className={`${styles.inputGroup} ${fieldErrors.adminIdInput ? styles.inputGroupError : ''}`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <label className={styles.label}>Admin ID</label>
                    <div className={styles.inputWrapper}>
                      <IdCard size={18} className={styles.inputIcon} />
                      <input
                        type="text"
                        value={adminIdInput}
                        onChange={(e) => { setAdminIdInput(e.target.value.toUpperCase()); clearFieldError('adminIdInput'); }}
                        placeholder="Enter your Admin ID (e.g. ADM7K9X)"
                        className={styles.input}
                        disabled={isLoading}
                      />
                    </div>
                    {fieldErrors.adminIdInput && (
                      <span className={styles.fieldError}>{fieldErrors.adminIdInput}</span>
                    )}
                  </motion.div>

                  {/* Login — Password */}
                  <motion.div
                    className={`${styles.inputGroup} ${fieldErrors.password ? styles.inputGroupError : ''}`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <label className={styles.label}>Password</label>
                    <div className={styles.inputWrapper}>
                      <Lock size={18} className={styles.inputIcon} />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => { setPassword(e.target.value); clearFieldError('password'); }}
                        placeholder="Enter your password"
                        className={styles.input}
                        disabled={isLoading}
                      />
                      <button
                        type="button"
                        className={styles.eyeButton}
                        onClick={() => setShowPassword(!showPassword)}
                        disabled={isLoading}
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                    {fieldErrors.password && (
                      <span className={styles.fieldError}>{fieldErrors.password}</span>
                    )}
                  </motion.div>
                </>
              )}

              {/* Error Message */}
              <AnimatePresence>
                {error && (
                  <motion.div
                    className={styles.errorBox}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <AlertCircle size={18} className={styles.errorIcon} />
                    <span>{error}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Success Message + Admin ID Copy */}
              <AnimatePresence>
                {success && (
                  <motion.div
                    className={styles.successBox}
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4 }}
                  >
                    <div className={styles.successText}>
                      <Check size={18} className={styles.successIcon} />
                      <span>{success}</span>
                    </div>
                    {generatedAdminId && (
                      <div className={styles.generatedIdBox}>
                        <div className={styles.generatedIdLabel}>Your Admin ID</div>
                        <div className={styles.generatedIdRow}>
                          <code className={styles.generatedId}>{generatedAdminId}</code>
                          <button
                            type="button"
                            className={`${styles.copyButton} ${copied ? styles.copyButtonCopied : ''}`}
                            onClick={handleCopyAdminId}
                          >
                            {copied ? <Check size={16} /> : <Copy size={16} />}
                            <span>{copied ? 'Copied!' : 'Copy'}</span>
                          </button>
                        </div>
                        <p className={styles.generatedIdWarning}>
                          ⚠ Save this ID securely — you'll need it to log in.
                        </p>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Submit Button */}
              <motion.button
                type="submit"
                className={styles.submitButton}
                disabled={isLoading}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: isSignUp ? 0.35 : 0.3 }}
                whileHover={!isLoading ? { scale: 1.02 } : {}}
                whileTap={!isLoading ? { scale: 0.98 } : {}}
              >
                {isLoading ? (
                  <div className={styles.spinner} />
                ) : isSignUp ? (
                  <>
                    <Shield size={18} />
                    Create Admin Account
                  </>
                ) : (
                  <>
                    <Lock size={18} />
                    Access Dashboard
                  </>
                )}
              </motion.button>

              {/* Toggle Mode Link */}
              <motion.div
                className={styles.toggleSection}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: isSignUp ? 0.4 : 0.35 }}
              >
                <p className={styles.toggleText}>
                  {isSignUp ? 'Already have an account? ' : "Don't have an account? "}
                  <button
                    type="button"
                    className={styles.toggleButton}
                    onClick={toggleMode}
                    disabled={isLoading}
                  >
                    {isSignUp ? 'Sign In' : 'Register'}
                  </button>
                </p>
              </motion.div>
            </motion.div>
          </form>
        </AnimatePresence>
      </motion.div>

      {/* Decorative Elements */}
      <motion.div
        className={styles.floatingBadge1}
        animate={{ y: [0, -20, 0], rotate: [0, 5, -5, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        🛡️
      </motion.div>
      <motion.div
        className={styles.floatingBadge2}
        animate={{ y: [0, 20, 0], rotate: [0, -5, 5, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
      >
        🔐
      </motion.div>
    </div>
  );
}
