import React, { useState } from 'react';
import { MapPin, Calendar, DollarSign } from 'lucide-react';

export default function InputForm({ onSubmit, isLoading }) {
    const [formData, setFormData] = useState({
    destination: '',
    travel_date: '',
    budget_type: 'standard',
    travel_style: 'relaxing',
    group_size: 'couple'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-md mx-auto border border-slate-100">
      <h2 className="text-2xl font-bold text-slate-800 mb-6 text-center">Plan Your Trip</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Destination</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <MapPin className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="text"
              name="destination"
              required
              placeholder="e.g. Dubai, Paris, Tokyo"
              className="pl-10 w-full rounded-lg border border-slate-200 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
              value={formData.destination}
              onChange={handleChange}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Travel Date</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Calendar className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="date"
              name="travel_date"
              required
              className="pl-10 w-full rounded-lg border border-slate-200 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
              value={formData.travel_date}
              onChange={handleChange}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Budget Type</label>
          <div className="relative">
             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <DollarSign className="h-5 w-5 text-slate-400" />
            </div>
            <select
              name="budget_type"
              className="pl-10 w-full rounded-lg border border-slate-200 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all appearance-none bg-white"
              value={formData.budget_type}
              onChange={handleChange}
            >
              <option value="minimal">Minimal</option>
              <option value="standard">Standard</option>
              <option value="luxury">Luxury</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Travel Style</label>
          <select
            name="travel_style"
            className="w-full rounded-lg border border-slate-200 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all bg-white"
            value={formData.travel_style}
            onChange={handleChange}
          >
            <option value="relaxing">Relaxing & Chill</option>
            <option value="adventure">Action & Adventure</option>
            <option value="culture">Culture & History</option>
            <option value="foodie">Food & Culinary</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Group Size</label>
          <select
            name="group_size"
            className="w-full rounded-lg border border-slate-200 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all bg-white"
            value={formData.group_size}
            onChange={handleChange}
          >
            <option value="solo">Solo</option>
            <option value="couple">Couple</option>
            <option value="family">Family</option>
            <option value="friends">Friends Group</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full mt-6 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors flex justify-center items-center shadow-md disabled:bg-slate-400"
        >
          {isLoading ? 'Generating Plan...' : 'Generate Plan'}
        </button>
      </form>
    </div>
  );
}
