import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { db, auth } from "../firebase";
import {
  doc,
  getDoc,
  collection,
  query,
  where,
  getDocs,
} from "firebase/firestore";

export default function BookDetails() {
  const { id } = useParams(); // book ID from URL
  const [book, setBook] = useState(null);
  const [owner, setOwner] = useState(null);
  const [similarBooks, setSimilarBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  // جلب بيانات الكتاب
  const fetchBookData = async () => {
    const docRef = doc(db, "books", id);
    const snapshot = await getDoc(docRef);

    if (snapshot.exists()) {
      const data = snapshot.data();
      setBook(data);
      fetchOwnerData(data.userId);
      fetchSimilarBooks(data.category);
    } else {
      setBook(null);
    }

    setLoading(false);
  };

  // جلب بيانات مالك الكتاب (المستخدم)
  const fetchOwnerData = async (uid) => {
    const userQuery = query(
      collection(db, "users"),
      where("uid", "==", uid)
    );

    const snap = await getDocs(userQuery);
    if (!snap.empty) {
      setOwner(snap.docs[0].data());
    }
  };

  // جلب كتب مشابهة حسب التصنيف
  const fetchSimilarBooks = async (category) => {
    const q = query(
      collection(db, "books"),
      where("category", "==", category)
    );

    const snap = await getDocs(q);
    const list = snap.docs
      .filter((doc) => doc.id !== id)
      .map((d) => ({ id: d.id, ...d.data() }));

    setSimilarBooks(list.slice(0, 4)); // أول 4 كتب
  };

  useEffect(() => {
    fetchBookData();
  }, [id]);

  if (loading)
    return (
      <p className="text-center p-10 text-white text-xl">⏳ جاري تحميل البيانات...</p>
    );

  if (!book)
    return (
      <p className="text-center p-10 text-red-400 text-xl">❌ الكتاب غير موجود</p>
    );

  return (
    <div className="min-h-screen bg-[#352C3C] text-white p-8">
      <div className="max-w-5xl mx-auto bg-white/10 p-6 rounded-xl shadow-lg backdrop-blur-md">

        {/* صورة الكتاب + معلومات */}
        <div className="grid md:grid-cols-2 gap-8">

          {/* الصورة */}
          <img
            src={book.imageURL}
            alt={book.title}
            className="w-full h-[400px] object-cover rounded-lg shadow-xl"
          />

          {/* معلومات الكتاب */}
          <div className="flex flex-col gap-4">
            <h1 className="text-4xl font-bold text-[#FFC300]">{book.title}</h1>

            <p className="text-lg text-gray-200">✍️ المؤلف: {book.author}</p>
            <p className="text-lg text-gray-200">🏫 الجامعة: {book.university}</p>

            <span className="bg-[#FFC300] text-[#1D3557] px-4 py-1 rounded-full font-bold w-fit">
              {book.category}
            </span>

            {/* زر التواصل */}
            <button className="bg-[#FFC300] text-[#1D3557] py-3 rounded-lg font-bold mt-4 hover:bg-yellow-400 transition">
              تواصل مع المالك
            </button>

            {/* زر حفظ الكتاب */}
            {auth.currentUser && (
              <button className="border-2 border-[#FFC300] text-[#FFC300] py-2 rounded-lg hover:bg-[#FFC300] hover:text-[#1D3557] transition">
                حفظ في المفضلة ★
              </button>
            )}
          </div>
        </div>

        {/* معلومات المالك */}
        {owner && (
          <div className="bg-white/10 p-5 rounded-lg mt-8">
            <h2 className="text-2xl font-bold text-[#FFC300] mb-2">
              💛 معلومات المالك
            </h2>
            <p>👤 الاسم: {owner.username}</p>
            <p>📧 البريد: {owner.email}</p>
            <p>🏬 الجامعة: {owner.university}</p>
          </div>
        )}

        {/* كتب مشابهة */}
        {similarBooks.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-[#FFC300] mb-4">
              كتب مشابهة
            </h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
              {similarBooks.map((bk) => (
                <div
                  key={bk.id}
                  className="bg-white/10 p-3 rounded-lg hover:scale-105 transition shadow-lg"
                >
                  <img
                    src={bk.imageURL}
                    className="w-full h-40 object-cover rounded-md"
                  />
                  <h3 className="mt-2 font-bold text-[#FFC300]">{bk.title}</h3>
                  <p className="text-gray-300">{bk.author}</p>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
