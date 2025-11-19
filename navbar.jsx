import { useState } from "react";
import "../styles/fonts.css";
import { Link } from "react-router-dom";
import { Menu, X, Search, BookOpen, PlusSquare } from "lucide-react"; // تم إضافة أيقونات جديدة
import { motion, AnimatePresence } from "framer-motion";
import AuthPage from "../pages/auth";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // قائمة الروابط الجديدة باللغة العربية
  const navLinks = [
    { name: "الرئيسية", to: "/" },
    { name: "المكتبة", to: "/books" },
    { name: "الجامعات", to: "/universities" }, // رابط جديد
    { name: "عن المنصة", to: "/about" },
    { name: "اتصل بنا", to: "/contact" },
  ];

  return (
    // الخلفية: كحلي داكن (Deep Navy) - النص: أبيض عاجي
    <nav className="bg-[#352C3C] text-[#F1FAEE] px-6 py-3 shadow-2xl sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        {/* الشعار - BookSwap */}
        <div className="flex items-center gap-2">
          {/* تم تعديل حجم اللوجو ليكون أقل ضخامة */}
          <img
            src="/assets/newlogo.png"
            alt="BookSwap Logo"
            className="w-10 h-10 object-contain"
          />
          <h1 className="text-2xl font-serif font-bold tracking-wide">BookSwap</h1>
        </div>

        {/* روابط الصفحة (الشاشات الكبيرة) */}
        <ul className="hidden md:flex gap-6 items-center text-lg">
          {/* عرض الروابط من القائمة الجديدة */}
          {navLinks.map((link) => (
            <li key={link.name}>
              {/* لون التحويم: ذهبي/أصفر ليتناسب مع الثيم الدافئ */}
              <Link to={link.to} className="hover:text-[#FFC300] transition duration-200">
                {link.name}
              </Link>
            </li>
          ))}
          
          {/* أيقونة البحث - متوفرة دائماً */}
          <li>
            <Link to="/search" aria-label="Search" className="hover:text-[#FFC300] transition duration-200">
              <Search className="w-5 h-5" />
            </Link>
          </li>
        </ul>

        {/* زر الإجراءات (CTA & Login) */}
        <div className="hidden md:flex gap-4 items-center">
          
          {/* زر "أضف مصدراً" - CTA بلون ذهبي بارز */}
          <button className="flex items-center gap-1 bg-[#FFC300] text-[#1D3557] px-4 py-2 rounded-lg font-semibold hover:bg-yellow-400 transition shadow-md">
             <PlusSquare className="w-4 h-4" />
             أضف مصدراً
          </button>

          {/* زر تسجيل الدخول/الملف الشخصي */}
          <Link to="/AuthPage" className="bg-[#457B9D] text-[#F1FAEE] px-4 py-2 rounded-lg font-semibold hover:bg-[#A8DADC] hover:text-[#1D3557] transition">
            تسجيل الدخول
          </Link>
        </div>

        {/* زر القائمة للجوال */}
        <button
          className="md:hidden text-3xl focus:outline-none text-[#F1FAEE]"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* القائمة المنسدلة للجوال مع Animation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            // خلفية قائمة الجوال: أفتح قليلاً من الخلفية الرئيسية
            className="md:hidden mt-3 bg-[#457B9D] rounded-lg p-4 overflow-hidden"
          >
            <ul className="flex flex-col gap-4 text-lg">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.to}
                    onClick={() => setIsOpen(false)}
                    className="block py-1 hover:text-[#FFC300] transition"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            
            {/* أزرار الجوال */}
            <Link to="/login" className="block text-center bg-[#FFC300] text-[#1D3557] w-full mt-4 py-2 rounded-lg font-semibold hover:bg-yellow-400 transition">
              تسجيل الدخول
            </Link>
            <Link to="/add-resource" className="block text-center border-2 border-[#FFC300] text-[#FFC300] w-full mt-2 py-2 rounded-lg font-semibold hover:bg-[#FFC300] hover:text-[#1D3557] transition">
              أضف مصدراً
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

