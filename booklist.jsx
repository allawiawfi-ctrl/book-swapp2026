import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";

export default function UserBookShowcase() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState("");
  const [loading, setLoading] = useState(true);

  const categories = [
    "كل الأقسام",
    "طب",
    "هندسة",
    "حاسوب",
    "قانون",
    "اقتصاد",
    "علوم",
    "دين",
    "روايات",
    "صيدلة",
    "تمريض",
  ];

  useEffect(() => {
    const q = query(collection(db, "books"), orderBy("created_at", "desc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setBooks(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase()) ||
      book.university.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      filterCat === "" || filterCat === "كل الأقسام"
        ? true
        : book.category === filterCat;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-[#352C3C] p-6 text-white">
      <h1 className="text-center text-[#FFC300] text-4xl font-bold mb-6">
        📚 جميع الكتب المتاحة للتبادل
      </h1>

      {/* 🔍 البحث + الفلترة */}
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-4 mb-6">
        <input
          type="text"
          placeholder="ابحث عن كتاب (العنوان، المؤلف، الجامعة...)"
          className="flex-grow p-3 rounded-lg text-black"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="p-3 rounded-lg text-black"
          value={filterCat}
          onChange={(e) => setFilterCat(e.target.value)}
        >
          {categories.map((cat, i) => (
            <option key={i} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* عرض الكتب */}
      {loading ? (
        <p className="text-center text-xl">⏳ جاري تحميل الكتب...</p>
      ) : filteredBooks.length === 0 ? (
        <p className="text-center text-xl text-red-300">لا توجد كتب مطابقة 😢</p>
      ) : (
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBooks.map((book) => (
            <div
              key={book.id}
              className="bg-white/10 backdrop-blur-md p-4 rounded-xl shadow-xl hover:scale-[1.02] transition border border-white/20"
            >
              <img
                src={book.imageURL}
                alt={book.title}
                className="w-full h-64 object-cover rounded-lg shadow-md"
              />

              <h2 className="text-xl font-bold text-[#FFC300] mt-3">
                {book.title}
              </h2>

              <p className="text-gray-200">✍️ {book.author}</p>
              <p className="text-gray-300">🏫 {book.university}</p>

              <span className="inline-block bg-[#FFC300] text-[#1D3557] px-3 py-1 mt-2 rounded-full text-sm font-bold">
                {book.category}
              </span>

              {/* زر عرض التفاصيل */}
              <button className="w-full bg-[#FFC300] text-[#1D3557] py-2 mt-4 rounded-lg font-semibold hover:bg-yellow-400 transition">
                عرض التفاصيل
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
