import React from 'react';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';

const FilterBar = ({ filters, setFilters }) => {
  const brands = ['Toyota', 'Honda', 'BMW', 'Mercedes', 'Tesla', 'Audi', 'Hyundai', 'Ford', 'Lexus'];
  const fuelTypes = ['Petrol', 'Diesel', 'Electric', 'Hybrid', 'CNG'];

  return (
    <div className="glass-card rounded-3xl p-6 mx-4 mb-8 flex flex-col md:flex-row items-center gap-6 shadow-xl border-slate-700/50">
      <div className="relative flex-grow w-full md:w-auto">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
        <input
          type="text"
          placeholder="Search by brand, model, or city..."
          className="w-full bg-slate-900/50 border border-slate-700 rounded-2xl py-3 pl-12 pr-4 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all placeholder:text-slate-600"
          value={filters.keyword}
          onChange={(e) => setFilters({ ...filters, keyword: e.target.value })}
        />
      </div>

      <div className="flex flex-wrap items-center gap-4 w-full md:w-auto">
        <select
          className="bg-slate-900/50 border border-slate-700 rounded-2xl py-3 px-4 focus:ring-2 focus:ring-primary outline-none transition-all cursor-pointer text-slate-400"
          value={filters.brand}
          onChange={(e) => setFilters({ ...filters, brand: e.target.value })}
        >
          <option value="">All Brands</option>
          {brands.map((b) => (
            <option key={b} value={b}>{b}</option>
          ))}
        </select>

        <select
          className="bg-slate-900/50 border border-slate-700 rounded-2xl py-3 px-4 focus:ring-2 focus:ring-primary outline-none transition-all cursor-pointer text-slate-400"
          value={filters.fuelType}
          onChange={(e) => setFilters({ ...filters, fuelType: e.target.value })}
        >
          <option value="">All Fuel Types</option>
          {fuelTypes.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>

        <select
          className="bg-slate-900/50 border border-slate-700 rounded-2xl py-3 px-4 focus:ring-2 focus:ring-primary outline-none transition-all cursor-pointer text-slate-400"
          value={filters.sort}
          onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
        >
          <option value="newest">Newest First</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
        </select>
      </div>
    </div>
  );
};

export default FilterBar;
