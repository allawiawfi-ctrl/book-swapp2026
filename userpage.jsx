import React, { useEffect, useState } from "react";
import { auth, db, storage } from "../firebase";
import {
  doc,
  getDoc,
  collection,
  query,
  where,
  getDocs
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

export default function ProfileCard() {
  const [userData, setUserData] = useState(null);
  const [userBooks, setUserBooks] = useState([]);
  const [uploading, setUploading] = useState(false);

  const user = auth.currentUser;

  const primaryLight = "#C9B6D3";
  const primaryDark = "#6F42C1";
  const accentGold = "#C8A850";
  const glowLight = "#FDF5E6";

  // جلب بيانات المستخدم من Firestore
  const fetchUserData = async () => {
    if (!user) return;

    const userRef = doc(db, "users", user.uid);
    const snap = await getDoc(userRef);

    if (snap.exists()) {
      setUserData(snap.data());
    }

    fetchUserBooks();
  };

  // جلب كتب المستخدم
  const fetchUserBooks = async () => {
    const q = query(collection(db, "books"), where("userId", "==", user.uid));
    const snap = await getDocs(q);

    const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    setUserBooks(list);
  };

  // رفع صورة بروفايل
  const uploadProfileImage = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);

    try {
      const storageRef = ref(storage, `profile/${user.uid}-${file.name}`);
      await uploadBytes(storageRef, file);
      const url = await getDownloadURL(storageRef);

      await setDoc(
        doc(db, "users", user.uid),
        { profileImage: url },
        { merge: true }
      );

      setUserData((prev) => ({ ...prev, profileImage: url }));
      alert("تم تحديث الصورة ✔️");
    } catch (err) {
      alert("حدث خطأ أثناء الرفع");
    }

    setUploading(false);
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  if (!userData)
    return (
      <p className="text-center text-white p-10 text-xl">⏳ جاري التحميل...</p>
    );

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6"
      style={{ backgroundColor: primaryLight }}
    >
      <div
        className="p-1 rounded-[2.5rem] shadow-2xl w-full max-w-4xl transform transition-transform duration-500 hover:scale-[1.01]"
        style={{
          background: `linear-gradient(to bottom right, ${primaryDark}, ${accentGold})`,
          boxShadow: `0 35px 70px -10px ${primaryDark}88`
        }}
      >
        <div
          dir="rtl"
          className="rounded-[2.4rem] p-8 flex flex-col md:flex-row justify-between border-2"
          style={{
            backgroundColor: glowLight,
            color: primaryDark,
            borderColor: primaryLight
          }}
        >
          {/* القسم الأيمن */}
          <div
            className="flex flex-col items-center text-center md:w-1/3 border-b-2 md:border-b-0 md:border-l-2 pb-6 md:pb-0"
            style={{ borderColor: `${primaryDark}33` }}
          >
            {/* صورة البروفايل */}
            <div className="relative">
              <div
                className="w-36 h-36 p-1 rounded-full flex items-center justify-center shadow-xl"
                style={{
                  background: `linear-gradient(to right, ${primaryLight}, ${accentGold})`,
                  boxShadow: `0 0 20px ${accentGold}88`
                }}
              >
                <img
                  src={
                    userData.profileImage ||
                    "https://cdn-icons-png.flaticon.com/512/847/847969.png"
                  }
                  alt="profile"
                  className="w-full h-full rounded-full object-cover border-4"
                  style={{ borderColor: glowLight }}
                />
              </div>

              {/* زر تغيير الصورة */}
              <label
                className="mt-3 cursor-pointer text-sm px-4 py-1 rounded-full shadow-lg"
                style={{
                  backgroundColor: primaryDark,
                  color: glowLight,
                  borderColor: accentGold
                }}
              >
                {uploading ? "جاري الرفع..." : "تغيير الصورة"}
                <input
                  type="file"
                  accept="image/*"
                  onChange={uploadProfileImage}
                  className="hidden"
                />
              </label>
            </div>

            <h2
              className="mt-4 text-4xl font-serif font-extrabold tracking-wider"
              style={{ color: primaryDark }}
            >
              {userData.username}
            </h2>

            <p
              className="text-sm mt-2 leading-6 px-4"
              style={{ color: `${primaryDark}CC` }}
            >
              {userData.university}
            </p>
          </div>

          {/* القسم الأيسر */}
          <div className="flex flex-col md:w-2/3 gap-6 md:pl-8 pt-6 md:pt-0">
            <div
              className="rounded-xl p-5 shadow-inner"
              style={{ backgroundColor: primaryLight }}
            >
              <h3
                className="text-xl font-bold mb-3"
                style={{ color: accentGold }}
              >
                معلومات المستخدم 📜
              </h3>

              <p className="mt-1" style={{ color: primaryDark }}>
                <span className="font-bold">📧 البريد:</span> {userData.email}
              </p>

              <p className="mt-1" style={{ color: primaryDark }}>
                <span className="font-bold">🏫 الجامعة:</span>{" "}
                {userData.university}
              </p>

              <p className="mt-1" style={{ color: primaryDark }}>
                <span className="font-bold">🕓 عضو منذ:</span>{" "}
                {new Date(
                  userData.created_at?.seconds * 1000
                ).toLocaleDateString("ar-IQ")}
              </p>
            </div>

            <div
              className="rounded-xl p-5 shadow-inner"
              style={{ backgroundColor: primaryLight }}
            >
              <h3
                className="text-xl font-bold mb-3"
                style={{ color: accentGold }}
              >
                كتبك 📚
              </h3>

              {userBooks.length === 0 ? (
                <p className="text-[#00000099]">لا توجد كتب مضافة.</p>
              ) : (
                <div className="grid sm:grid-cols-2 gap-4">
                  {userBooks.map((book) => (
                    <div
                      key={book.id}
                      className="bg-white/20 p-3 rounded-lg shadow hover:scale-105 transition"
                    >
                      <img
                        src={book.imageURL}
                        className="w-full h-40 object-cover rounded-lg"
                      />
                      <h4
                        className="mt-2 text-lg font-bold"
                        style={{ color: primaryDark }}
                      >
                        {book.title}
                      </h4>
                      <p className="text-sm" style={{ color: primaryDark }}>
                        {book.author}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
