import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { createCar, updateCar, getCar, uploadImages } from '../services/api';
import toast from 'react-hot-toast';
import { 
  Car, Tag, Calendar, DollarSign, Fuel, MapPin, 
  Info, Image, ChevronLeft, PlusCircle, Save, Phone, Hash, Star, Upload
} from 'lucide-react';

const AddEditCar = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    year: new Date().getFullYear(),
    price: '',
    fuelType: 'Petrol',
    mileage: '',
    location: '',
    contactNumber: '',
    description: '',
    imageUrls: [],
    isFeatured: false,
  });

  const [imageInput, setImageInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [uploadLoading, setUploadLoading] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (isEdit) {
      fetchCar();
    }
  }, [id]);

  const fetchCar = async () => {
    try {
      const { data } = await getCar(id);
      setFormData({
        ...data.car,
        imageUrls: data.car.imageUrls || []
      });
      setImageInput(data.car.imageUrls?.join(', ') || '');
    } catch (err) {
      toast.error('Failed to load car data');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Process images from comma-separated string
    const processedImages = imageInput
      .split(',')
      .map(url => url.trim())
      .filter(url => url !== '');

    const finalData = {
      ...formData,
      imageUrls: processedImages
    };

    try {
      if (isEdit) {
        await updateCar(id, finalData);
        toast.success('Listing updated!');
      } else {
        await createCar(finalData);
        toast.success('Car listed successfully!');
      }
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Action failed');
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploadLoading(true);
    const formData = new FormData();
    for (let i = 0; i < files.length; i++) {
      formData.append('images', files[i]);
    }

    try {
      const { data } = await uploadImages(formData);
      const uploadedUrls = data.imageUrls.join(', ');
      
      // Append to existing input
      setImageInput(prev => prev ? `${prev}, ${uploadedUrls}` : uploadedUrls);
      toast.success('Images uploaded successfully!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Upload failed');
    } finally {
      setUploadLoading(false);
      // Reset file input
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const inputClass = "w-full bg-slate-900/50 border border-slate-700 rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all";
  const labelClass = "text-sm font-bold text-slate-400 ml-2 block mb-2";

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <Link to={isEdit ? `/cars/${id}` : '/dashboard'} className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-8 group">
        <ChevronLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
        {isEdit ? 'Back to details' : 'Back to dashboard'}
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card rounded-[40px] p-10 shadow-2xl border-slate-700/50"
      >
        <div className="mb-12 flex items-center gap-6">
          <div className="w-20 h-20 bg-primary/10 text-primary rounded-3xl flex items-center justify-center rotate-6 shadow-xl shadow-primary/5">
            {isEdit ? <Save size={40} /> : <PlusCircle size={40} />}
          </div>
          <div>
            <h1 className="text-4xl font-black mb-2">{isEdit ? 'Edit' : 'List a'} <span className="text-primary">Car</span></h1>
            <p className="text-slate-400 font-medium">Enter technical details, pricing, and contact info for your vehicle.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className={labelClass}>Brand</label>
              <div className="relative">
                <Tag className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                <input
                  type="text"
                  placeholder="e.g. Toyota"
                  className={inputClass}
                  value={formData.brand}
                  onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className={labelClass}>Model</label>
              <div className="relative">
                <Car className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                <input
                  type="text"
                  placeholder="e.g. Camry"
                  className={inputClass}
                  value={formData.model}
                  onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className={labelClass}>Manufacturing Year</label>
              <div className="relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                <input
                  type="number"
                  className={inputClass}
                  value={formData.year}
                  onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                  min="1990"
                  max={new Date().getFullYear() + 1}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className={labelClass}>Price (₹)</label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-bold">₹</div>
                <input
                  type="number"
                  placeholder="0.00"
                  className={inputClass}
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className={labelClass}>Fuel Type</label>
              <div className="relative">
                <Fuel className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                <select
                  className={`${inputClass} appearance-none`}
                  value={formData.fuelType}
                  onChange={(e) => setFormData({ ...formData, fuelType: e.target.value })}
                >
                  <option value="Petrol">Petrol</option>
                  <option value="Diesel">Diesel</option>
                  <option value="Electric">Electric</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="CNG">CNG</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className={labelClass}>Mileage (Kilometers)</label>
              <div className="relative">
                <Hash className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                <input
                  type="number"
                  placeholder="e.g. 50000"
                  className={inputClass}
                  value={formData.mileage}
                  onChange={(e) => setFormData({ ...formData, mileage: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className={labelClass}>Location (City)</label>
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                <input
                  type="text"
                  placeholder="e.g. New York"
                  className={inputClass}
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className={labelClass}>Contact Number</label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                <input
                  type="text"
                  placeholder="e.g. +1 234 567 8900"
                  className={inputClass}
                  value={formData.contactNumber}
                  onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
                  required
                />
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between ml-2">
              <label className="text-sm font-bold text-slate-400">Image URLs (Comma separated)</label>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploadLoading}
                className="text-xs font-bold text-primary hover:text-primary-dark flex items-center gap-1.5 transition-colors disabled:opacity-50"
              >
                <Upload size={14} />
                {uploadLoading ? 'Uploading...' : 'Upload from Device'}
              </button>
            </div>
            
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileUpload}
              multiple
              accept="image/*"
              className="hidden"
            />

            <div className="relative">
              <Image className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
              <input
                type="text"
                placeholder="https://url1.jpg, https://url2.jpg, ..."
                className={inputClass}
                value={imageInput}
                onChange={(e) => setImageInput(e.target.value)}
              />
            </div>
            <p className="text-xs text-slate-500 ml-2">Add image URLs manually or click 'Upload from Device' to pick multiple images from your local system.</p>
          </div>

          <div className="space-y-2">
            <label className={labelClass}>Detailed Description</label>
            <div className="relative">
              <Info className="absolute left-4 top-6 text-slate-500" size={20} />
              <textarea
                placeholder="Tell buyers about the condition, service history, and key features..."
                className={`${inputClass} min-h-[160px] pl-12 pt-5 resize-none`}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="flex items-center gap-3 bg-slate-800/30 p-6 rounded-3xl border border-slate-700/50 hover:border-primary/50 transition-colors cursor-pointer group"
               onClick={() => setFormData({ ...formData, isFeatured: !formData.isFeatured })}>
            <div className={`p-3 rounded-xl transition-all ${formData.isFeatured ? 'bg-primary text-white scale-110 shadow-lg shadow-primary/20' : 'bg-slate-800 text-slate-500'}`}>
              <Star size={24} fill={formData.isFeatured ? "currentColor" : "none"} />
            </div>
            <div>
              <h4 className="font-bold text-lg">Mark as Featured Listing</h4>
              <p className="text-sm text-slate-500">Featured cars get higher visibility and a glowing badge on the homepage.</p>
            </div>
            <div className="ml-auto">
              <input 
                type="checkbox" 
                checked={formData.isFeatured} 
                onChange={() => {}} // Handled by div click
                className="w-6 h-6 rounded-lg accent-primary cursor-pointer"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary hover:bg-primary-dark text-white rounded-2xl py-6 font-black text-xl transition-all shadow-2xl shadow-primary/30 flex items-center justify-center gap-4 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 mt-12"
          >
            {loading ? 'Processing...' : (
              isEdit ? (
                <><Save size={24} /> Save Changes</>
              ) : (
                <><PlusCircle size={24} /> Launch Listing</>
              )
            )}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default AddEditCar;
