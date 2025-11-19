import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Search } from "lucide-react"; // 🔍 استيراد أيقونة البحث
import "../styles/fonts.css";

// 🔍 مكون شريط البحث الداخلي
const SearchBar = ({ goldGradient }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Searching for:', searchTerm);
    // منطق البحث الفعلي: يمكن توجيه المستخدم لصفحة النتائج
    // مثال: navigate(`/search?q=${searchTerm}`); 
  };

  return (
    <form 
      onSubmit={handleSearch} 
      // التصميم: خلفية شفافة قليلاً (لتناسب الخلفية العريقة)، ظل خفيف
      className="w-full max-w-2xl flex items-center bg-white/90 backdrop-blur-sm rounded-full overflow-hidden shadow-2xl mt-8"
    >
      {/* حقل البحث */}
      <input
        type="search"
        // تعريب نص Placeholder وتخصيصه
        placeholder="ابحث عن الكتب، التخصصات، المؤلفين، أو الجامعة..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        // إزالة التركيز المزعج واستخدام خلفية شفافة
        className="flex-grow p-4 text-lg text-gray-800 placeholder-gray-500 border-none focus:ring-0 focus:outline-none bg-transparent"
        aria-label="Search input"
      />

      {/* زر البحث - CTA بتدرج ذهبي واضح */}
      <button
        type="submit"
        // استخدام تدرج ذهبي ليتناسب مع عنوان الـ Hero
        className={`flex items-center gap-1 px-8 py-4 bg-gradient-to-r ${goldGradient} text-gray-900 font-bold transition duration-150 ease-in-out hover:opacity-90 disabled:opacity-50`}
        disabled={!searchTerm.trim()}
      >
        <Search className="w-5 h-5" />
        بحث
      </button>
    </form>
  );
};


export default function Home() {
  // الألوان: البنفسجي الفاتح (#C9B6D3) والذهبي
  const primaryColor = "#C9B6D3"; 
  const primaryTailwind = "bg-[#C9B6D3]"; 
  const goldGradient = "from-amber-400 to-yellow-600";

  // ... (باقي البيانات كما هي)
  const latestResources = [
    { name: "Think Python ", date: "جامعة البصرة", img: "/assets/Think Python.png", category: "حاسوب" },
    { name: "أساسيات الكيمياء العضوية", date: "جامعة الموصل", img: "/assets/كيمياء.png", category: "علمي" },
    { name: "تاريخ الفكر الاقتصادي الحديث", date: "جامعة البصرة", img: "/assets/تاريخ الفكر الاقتصادي.jpg", category: "أدبي" },
  ];

  const popularMajors = [
    { title: "كتب الطب البشري", until: "اطلع على دليل التبادل", badge: "مطلوب", img: "/assets/images/medical.jpg" },
    { title: "مصادر الهندسة المدنية", until: "شاهد آخر المبادلات", badge: "ساخن", img: "/assets/images/civil.jpg" },
    { title: "أبحاث القانون العام", until: "تبادل الملفات الرقمية", badge: "جديد", img: "/assets/images/law.jpg" },
  ];

  const stats = [
    { value: 18, label: "جامعة مشاركة" },
    { value: 9500, label: "كتاب ومصدر متاح" },
    { value: 1720, label: "مستخدم نشط شهرياً" },
    { value: 540, label: "مبادلة ناجحة" },
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };

  const Counter = ({ end }) => {
    const [count, setCount] = useState(0);
    useEffect(() => {
      let start = 0;
      const duration = 1500;
      const increment = end / (duration / 16);
      const counter = setInterval(() => {
        start += increment;
        if (start >= end) {
          start = end;
          clearInterval(counter);
        }
        setCount(Math.floor(start));
      }, 16);
      return () => clearInterval(counter);
    }, [end]);
    return <>{count.toLocaleString()}+</>;
  };

  return (
    <div className="auth-font">
      {/* 🌟 Hero - بوابة المعرفة الجامعية */}
      <div
        className="relative h-[80vh] flex flex-col items-center justify-center text-white bg-cover bg-center"
        // يمكن تغيير صورة الخلفية إلى شيء يخص الكتب أو الجامعة
        style={{ backgroundImage: "url('/assets/hero.png')" }}
      >
        <div className="absolute inset-0 z-0 bg-black/50" /> 
        <img
          src="./assets/Logo.png"
          alt="Watermark"
          className="absolute opacity-10 bottom-10 right-10 w-32 z-0"
        />

        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          // عنوان ذهبي
          className={`text-xl md:text-4xl font-extrabold z-10 text-center bg-gradient-to-r ${goldGradient} bg-clip-text text-transparent`}
        >
          Exchange Worlds, Discover Stories!
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-white z-10 mt-4 text-xl text-center max-w-2xl"
        >
          منصة الجامعات العراقية لتبادل المصادر العلمية المتنوعة بين الطلاب والباحثين.
        </motion.p>
        
        {/* 🔍 إضافة شريط البحث هنا */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="z-10 w-full flex justify-center px-4"
        >
          <SearchBar goldGradient={goldGradient} />
        </motion.div>


        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0 }} // تأخير التنقل بعد البحث
          className="z-10 mt-8 flex gap-4"
        >
          {/* زر رئيسي: تصفح الكتب (ذهبي) */}
          <Link
            to="/resources"
            className={`bg-gradient-to-r ${goldGradient} text-gray-900 px-6 py-3 rounded-full font-bold hover:shadow-xl hover:scale-105 transition shadow-lg`}
          >
            تصفح المصادر الآن
          </Link>
          {/* زر ثانوي: أضف كتاب (بنفسجي فاتح/ذهبي) */}
          <Link
            to="/add-resource"
            className={`border border-[#C9B6D3] text-white/90 px-6 py-3 rounded-full hover:bg-[#C9B6D3]/30 hover:text-white hover:scale-105 transition`}
          >
            أضف كتاباً للتبادل
          </Link>
        </motion.div>
      </div>

      {/* شريط الأخبار */}
      {/* ... (باقي الكود كما هو) ... */}
      <div className={`${primaryTailwind} text-gray-900 py-2 overflow-hidden`}>
        <motion.div
          animate={{ x: ["100%", "-100%"] }}
          transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
          className="whitespace-nowrap font-semibold text-lg"
        >
          📚 دليل المصادر الجديد متاح الآن! — 🎓 انضم لأكثر من 18 جامعة مشاركة — ✨ أحدث كتب التخصصات العلمية والإنسانية متوفرة للتبادل!
        </motion.div>
      </div>

      {/* 📚 أحدث المصادر المضافة */}
      {/* ... (باقي الأقسام كما هي) ... */}
      <motion.section
        className="max-w-6xl mx-auto px-4 py-16"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className={`text-3xl font-extrabold mb-10 text-center bg-gradient-to-r ${goldGradient} bg-clip-text text-transparent`}>
          أحدث المصادر المضافة
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {latestResources.map((r, i) => (
            <motion.div
              key={i}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition relative border-t-4 border-[#C9B6D3]"
              whileHover={{ scale: 1.04 }}
            >
              <div className={`absolute top-0 right-0 ${primaryTailwind} text-gray-800 text-xs font-bold px-3 py-1 rounded-bl-lg`}>{r.category}</div>
              <img src={r.img} className="h-56 w-full object-cover" alt={r.name} loading="lazy" />
              <div className="p-5 flex flex-col gap-2">
                <h3 className="font-bold text-xl text-gray-800">{r.name}</h3>
                <p className="text-gray-600">المصدر: **{r.date}**</p>
                {/* زر بتدرج ذهبي */}
                <Link
                  to="/resources"
                  className={`mt-3 bg-gradient-to-r ${goldGradient} text-gray-900 py-2 px-4 rounded-lg font-semibold text-center hover:opacity-90 w-full transition`}
                >
                  عرض تفاصيل التبادل
                </Link>
              </div>
              {/* خط سفلي بتدرج ذهبي */}
              <div className={`absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r ${goldGradient}`} />
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* 🎓 أشهر التخصصات المطلوبة */}
      <motion.section
        className="max-w-6xl mx-auto px-4 py-16"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        transition={{ duration: 0.6, delay: 0.1 }}
        viewport={{ once: true }}
      >
        <h2 className={`text-3xl font-extrabold mb-10 text-center bg-gradient-to-r ${goldGradient} bg-clip-text text-transparent`}>
          أشهر التخصصات المطلوبة
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {popularMajors.map((m, i) => (
            <motion.div
              key={i}
              className="relative rounded-xl overflow-hidden shadow-md hover:shadow-xl transition group border-2 border-transparent hover:border-[#C9B6D3]"
              whileHover={{ scale: 1.03 }}
            >
              <img src={m.img} alt={m.title} className="h-56 w-full object-cover group-hover:brightness-90 transition" loading="lazy" />
              {m.badge && (
                // شارة ذهبية
                <div className={`absolute top-3 left-3 bg-yellow-500 text-gray-900 px-3 py-1 rounded text-sm font-bold animate-pulse shadow-md`}>
                  {m.badge}
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-5 flex flex-col justify-end">
                <h3 className="text-white text-xl font-bold">{m.title}</h3>
                <p className="text-yellow-400 text-sm mt-1">{m.until}</p>
                <Link
                  to="/majors"
                  className="mt-3 text-sm text-white font-semibold underline hover:text-yellow-300 transition w-max"
                >
                  اكتشف المزيد →
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* 📊 الإحصائيات - دليل النجاح */}
      <motion.section
        // خلفية الشريط بالبنفسجي الفاتح مع تدرج للذهبي
        className={`bg-gradient-to-r from-[#C9B6D3] via-[#C9B6D3] to-yellow-400 py-16 text-gray-900`}
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        transition={{ duration: 0.6, delay: 0.3 }}
        viewport={{ once: true }}
      >
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s, i) => (
            <div key={i} className="flex flex-col items-center">
              <h3 className="text-5xl font-extrabold text-gray-900">
                <Counter end={s.value} />
              </h3>
              <p className="text-gray-800/90 mt-2 text-lg font-medium">{s.label}</p>
            </div>
          ))}
        </div>
      </motion.section>
    </div>
  );
}