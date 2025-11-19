import React, { useState } from "react";
import { auth, db } from "../firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [university, setUniversity] = useState("");

  const handleAuth = async (e) => {
    e.preventDefault();

    try {
      if (isLogin) {
        // 🔐 تسجيل دخول
        await signInWithEmailAndPassword(auth, email, password);
        alert("تم تسجيل الدخول بنجاح ✔️");

      } else {
        // 🆕 إنشاء حساب جديد
        const userCredential = await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );

        const user = userCredential.user;

        // 📝 حفظ بيانات المستخدم داخل Firestore
        await setDoc(doc(db, "users", user.uid), {
          uid: user.uid,
          username: username,
          email: email,
          university: university,
          created_at: new Date(),
        });

        alert("تم إنشاء الحساب وتخزين المعلومات ✔️");
      }

    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#352C3C] text-white p-6">
      <div className="bg-white/10 backdrop-blur-md p-8 rounded-xl w-full max-w-md shadow-xl">

        <h1 className="text-3xl mb-6 text-center text-[#FFC300] font-bold">
          {isLogin ? "تسجيل الدخول" : "إنشاء حساب جديد"}
        </h1>

        <form onSubmit={handleAuth} className="flex flex-col gap-4 text-right">

          {/* حقل الاسم يظهر فقط عند إنشاء حساب */}
          {!isLogin && (
            <>
              <input
                type="text"
                placeholder="اسم المستخدم"
                className="p-3 rounded-lg bg-white text-black"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />

              <input
                type="text"
                placeholder="الجامعة"
                className="p-3 rounded-lg bg-white text-black"
                value={university}
                onChange={(e) => setUniversity(e.target.value)}
              />
            </>
          )}

          <input
            type="email"
            placeholder="البريد الإلكتروني"
            className="p-3 rounded-lg bg-white text-black"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="كلمة المرور"
            className="p-3 rounded-lg bg-white text-black"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="submit"
            className="bg-[#FFC300] text-[#1D3557] py-3 rounded-lg font-semibold hover:bg-yellow-400 transition"
          >
            {isLogin ? "دخول" : "إنشاء حساب"}
          </button>
        </form>

        <p className="mt-4 text-center">
          {isLogin ? "ليس لديك حساب؟" : "لديك حساب؟"}{" "}
          <button
            className="text-[#FFC300]"
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin ? "إنشاء حساب" : "تسجيل الدخول"}
          </button>
        </p>
      </div>
    </div>
  );
}
