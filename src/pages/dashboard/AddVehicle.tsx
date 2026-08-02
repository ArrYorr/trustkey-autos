import { useState, useNavigate } from 'react';
import { Link } from 'react-router-dom';

export default function AddVehicle() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    make: '',
    model: '',
    year: '',
    price: '',
    mileage: '',
    imageUrl: '',
    sellerName: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for this field when user types
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.make) newErrors.make = 'Make is required';
    if (!formData.model) newErrors.model = 'Model is required';
    if (!formData.year || isNaN(Number(formData.year)) || Number(formData.year) < 1900) {
      newErrors.year = 'Valid year required';
    }
    if (!formData.price || isNaN(Number(formData.price)) || Number(formData.price) <= 0) {
      newErrors.price = 'Valid price required';
    }
    if (!formData.mileage) newErrors.mileage = 'Mileage is required';
    if (!formData.imageUrl) newErrors.imageUrl = 'Image URL is required';
    if (!formData.sellerName) newErrors.sellerName = 'Seller name is required';
    return Object.keys(newErrors).length === 0 ? true : newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationResult = validate();
    if (validationResult !== true) {
      setErrors(validationResult as Record<string, string>);
      return;
    }

    setIsSubmitting(true);
    // TODO: Replace with actual Supabase insert
    // For now, simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setSubmitSuccess(true);
    // Redirect to dashboard or marketplace after success
    setTimeout(() => {
      navigate('/marketplace');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#0f1b2e] text-white p-8">
      <div className="max-w-4xl mx-auto">
        <Link to="/dashboard" className="mb-6 inline-block text-[#d4af37] hover:text-white">
          &larr; Back to Dashboard
        </Link>
        <h1 className="text-3xl font-bold mb-6">Add New Vehicle</h1>

        {submitSuccess && (
          <div className="bg-[#0f1b2e]/80 border border-[#d4af37]/50 rounded-lg p-4 mb-6">
            <p className="text-green-400">Vehicle added successfully! Redirecting...</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Make</label>
            <input
              type="text"
              name="make"
              value={formData.make}
              onChange={handleChange}
              className={`w-full px-4 py-2 bg-[#1a2b4c] border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#d4af37] ${errors.make ? 'border-red-500' : ''}`}
              placeholder="e.g., Toyota"
            />
            {errors.make && <p className="mt-1 text-red-400 text-sm">{errors.make}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Model</label>
            <input
              type="text"
              name="model"
              value={formData.model}
              onChange={handleChange}
              className={`w-full px-4 py-2 bg-[#1a2b4c] border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#d4af37] ${errors.model ? 'border-red-500' : ''}`}
              placeholder="e.g., Camry"
            />
            {errors.model && <p className="mt-1 text-red-400 text-sm">{errors.model}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Year</label>
              <input
                type="number"
                name="year"
                value={formData.year}
                onChange={handleChange}
                className={`w-full px-4 py-2 bg-[#1a2b4c] border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#d4af37] ${errors.year ? 'border-red-500' : ''}`}
                min="1900"
                max={new Date().getFullYear() + 1}
                placeholder="e.g., 2023"
              />
              {errors.year && <p className="mt-1 text-red-400 text-sm">{errors.year}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Price (NGN)</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                className={`w-full px-4 py-2 bg-[#1a2b4c] border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#d4af37] ${errors.price ? 'border-red-500' : ''}`}
                min="0"
                placeholder="e.g., 50000000"
              />
              {errors.price && <p className="mt-1 text-red-400 text-sm">{errors.price}</p>}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Mileage</label>
              <input
                type="text"
                name="mileage"
                value={formData.mileage}
                onChange={handleChange}
                className={`w-full px-4 py-2 bg-[#1a2b4c] border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#d4af37] ${errors.mileage ? 'border-red-500' : ''}`}
                placeholder="e.g., 15,000 km"
              />
              {errors.mileage && <p className="mt-1 text-red-400 text-sm">{errors.mileage}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Seller Name</label>
              <input
                type="text"
                name="sellerName"
                value={formData.sellerName}
                onChange={handleChange}
                className={`w-full px-4 py-2 bg-[#1a2b4c] border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#d4af37] ${errors.sellerName ? 'border-red-500' : ''}`}
                placeholder="e.g., Elite Motors Ltd"
              />
              {errors.sellerName && <p className="mt-1 text-red-400 text-sm">{errors.sellerName}</p>}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Image URL</label>
            <input
              type="text"
              name="imageUrl"
              value={formData.imageUrl}
              onChange={handleChange}
              className={`w-full px-4 py-2 bg-[#1a2b4c] border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#d4af37] ${errors.imageUrl ? 'border-red-500' : ''}`}
              placeholder="https://example.com/image.jpg"
            />
            {errors.imageUrl && <p className="mt-1 text-red-400 text-sm">{errors.imageUrl}</p>}
          </div>

          <div className="flex items-center justify-center">
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full bg-[#d4af37] text-[#0f1b2e] px-6 py-3 rounded-lg font-medium hover:bg-[#b8860b] transition-colors disabled:opacity-50`}
            >
              {isSubmitting ? 'Adding...' : 'Add Vehicle'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}