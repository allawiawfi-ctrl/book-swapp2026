import React, { useState } from "react";
import { db, storage, auth } from "../firebase";
import { collection, addDoc, Timestamp } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

export default function AddBook() {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("");
  const [university, setUniversity] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const categories = [
    "طب", "هندسة", "حاسوب", "قانون", "اقتصاد",
    "علوم", "دين", "روايات", "صيدلة", "تمريض"
  ];

  const handleAddBook = async (e) => {
    e.preventDefault();

    if (!auth.currentUser) {
      alert("يجب تسجيل الدخول لإضافة كتاب");
      return;
    }

    if (!title || !author || !category || !university || !image) {
      alert("الرجاء ملء جميع الحقول");
      return;
    }

    setLoading(true);

    try {
      // 1) رفع الصورة إلى Firebase Storage
      const imageRef = ref(storage, `books/${Date.now()}-${image.name}`);
      await uploadBytes(imageRef, image);

      // 2) الحصول على رابط الصورة
      const imageURL = await getDownloadURL(imageRef);

      // 3) حفظ بيانات الكتاب في Firestore
      await addDoc(collection(db, "books"), {
        title,
        author,
        category,
        university,
        imageURL,
        userId: auth.currentUser.uid,
        created_at: Timestamp.now(),
      });

      alert("تمت إضافة الكتاب بنجاح ✔️");

      // تصفير الحقول بعد الإضافة
      setTitle("");
      setAuthor("");
      setCategory("");
      setUniversity("");
      setImage(null);

    } catch (err) {
      console.error(err);
      alert("حدث خطأ أثناء إضافة الكتاب");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen p-8 bg-[#352C3C] text-white flex items-center justify-center">
      <form
        onSubmit={handleAddBook}
        className="bg-white/10 backdrop-blur-lg p-8 rounded-xl w-full max-w-lg shadow-xl flex flex-col gap-4"
      >
        <h2 className="text-3xl text-center text-[#FFC300] font-bold mb-4">
          إضافة كتاب جديد
        </h2>

        <input
          type="text"
          placeholder="عنوان الكتاب"
          className="p-3 rounded-lg bg-white text-black"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="اسم المؤلف"
          className="p-3 rounded-lg bg-white text-black"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />

        <select
          className="p-3 rounded-lg bg-white text-black"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">اختر التصنيف</option>
          {categories.map((cat, i) => (
            <option key={i} value={cat}>{cat}</option>
          ))}
        </select>

        <input
          type="text"
          placeholder="الجامعة"
          className="p-3 rounded-lg bg-white text-black"
          value={university}
          onChange={(e) => setUniversity(e.target.value)}
        />

        <label className="text-sm text-[#FFC300]">صورة الكتاب:</label>
        <input
          type="file"
          accept="image/*"
          className="p-3 rounded-lg bg-white text-black"
          onChange={(e) => setImage(e.target.files[0])}
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-[#FFC300] text-[#1D3557] py-3 rounded-lg font-semibold hover:bg-yellow-400 transition"
        >
          {loading ? "جارٍ الرفع..." : "إضافة الكتاب"}
        </button>
      </form>
    </div>
  );
}
