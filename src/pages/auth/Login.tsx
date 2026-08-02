import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: '',
    password: '',
    role: 'buyer',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // TODO: Replace with actual auth API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      navigate('/marketplace');
    } catch (err) {
      setError('Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f1b2e] flex items-center justify-center p-6">
      <div className="w-full max-w-xs space-y-6 bg-[#1a2b4c]/50 border border-[#d4af37]/30 rounded-lg p-8">
        <h1 className="text-2xl font-bold text-center text-white">Sign In</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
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
              className="w-full px-3 py-2 bg-[#0f1b2e] border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Account Type</label>
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-[#0f1b2e] border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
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
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
        <p className="text-center text-gray-400">
          Don't have an account?{' '}
          <a href="/register" className="text-[#d4af37] hover:underline">Sign Up</a>
        </p>
      </div>
    </div>
  );
}