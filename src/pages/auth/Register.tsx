import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'buyer',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    setError('');
    setSuccess(false);
  };

  const validate = () => {
    if (!form.name) return 'Name is required';
    if (!form.email) return 'Email is required';
    if (!form.email.includes('@')) return 'Enter a valid email';
    if (!form.password) return 'Password is required';
    if (form.password.length < 6) return 'Password must be at least 6 characters';
    if (form.password !== form.confirmPassword) return 'Passwords do not match';
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      setLoading(false);
      return;
    }
    try {
      // TODO: Replace with actual registration API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      setSuccess(true);
      // Auto login after registration
      setTimeout(() => {
        navigate('/marketplace');
      }, 1000);
    } catch (err) {
      setError('Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f1b2e] flex items-center justify-center p-6">
      <div className="w-full max-w-xs space-y-6 bg-[#1a2b4c]/50 border border-[#d4af37]/30 rounded-lg p-8">
        <h1 className="text-2xl font-bold text-center text-white">Create Account</h1>
        {success && (
          <div className="text-green-400 text-center">
            Account created successfully! Redirecting...
          </div>
        )}
        {!success && (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Full Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 bg-[#0f1b2e] border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 bg-[#0f1b2e] border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Password</label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                required
                minLength={6}
                className="w-full px-3 py-2 bg-[#0f1b2e] border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 bg-[#0f1b2e] border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Account Type</label>
              <select
                name="role"
                value={form.role}
                onChange={handleChange}
                className="w-full px-3 py-2 bg-[#0f1b2e] border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-[d4af37]"
              >
                <option value="buyer">Buyer</option>
                <option value="seller">Seller</option>
              </select>
            </div>
            {error && (
              <p className="text-red-400 text-sm text-center">{error}</p>
            )}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#d4af37] text-[#0f1b2e] px-4 py-2 rounded-md font-medium hover:bg-[#b8860b] transition-colors disabled:opacity-50"
            >
              {loading ? 'Creating account...' : 'Sign Up'}
            </button>
          </form>
        )}
        <p className="text-center text-gray-400">
          Already have an account?{' '}
          <a href="/login" className="text-[#d4af37] hover:underline">Sign In</a>
        </p>
      </div>
    </div>
  );
}