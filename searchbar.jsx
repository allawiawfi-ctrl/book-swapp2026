import React, { useState } from 'react';
import "../styles/fonts.css";
import { Search, SlidersHorizontal } from 'lucide-react'; // تم إضافة SlidersHorizontal لأيقونة الفلاتر

const SearchBar = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Searching for:', searchTerm);
    // أضف منطق البحث الفعلي هنا
  };

  const openFilters = () => {
    console.log('Opening advanced filters...');
    // أضف منطق فتح نافذة أو قسم الفلاتر المتقدمة هنا
  };

  return (
    // الخلفية: لون فاتح أو شفاف إذا كان الشريط سيتم وضعه فوق الخلفية العريقة
    <div className="flex justify-center p-6 bg-transparent"> 
      <form 
        onSubmit={handleSearch} 
        // المظهر: الظل أقوى، حواف مستديرة قليلاً
        className="w-full max-w-xl flex items-center shadow-2xl rounded-xl overflow-hidden bg-white border border-[#457B9D]"
      >
        
        {/* زر الفلاتر المتقدمة - الجديد */}
        <button
          type="button"
          onClick={openFilters}
          aria-label="Advanced Filters"
          // اللون: كحلي داكن مع تحويم ذهبي فاتح
          className="p-3 text-[#1D3557] hover:text-[#FFC300] transition duration-150 border-r border-gray-200"
        >
          <SlidersHorizontal className="w-5 h-5" />
        </button>

        {/* حقل البحث */}
        <input
          type="search"
          // تعريب نص Placeholder ليتناسب مع المحتوى
          placeholder="ابحث عن الكتب، المؤلفين، التخصصات أو الجامعات..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          // إزالة الحدود والتركيز المزعج
          className="flex-grow p-4 text-lg text-gray-800 placeholder-gray-500 border-none focus:ring-0 focus:outline-none"
          aria-label="Search input"
        />

        {/* زر البحث - CTA بلون ذهبي واضح */}
        <button
          type="submit"
          // اللون: ذهبي (Gold) مع نص كحلي داكن
          className="flex items-center gap-1 px-6 py-4 bg-[#FFC300] text-[#1D3557] font-semibold transition duration-150 ease-in-out hover:bg-yellow-500 focus:outline-none focus:ring-4 focus:ring-yellow-300 disabled:opacity-70"
          disabled={!searchTerm.trim()}
        >
          <Search className="w-5 h-5" />
          بحث
        </button>
      </form>
    </div>
  );
};

export default SearchBar;