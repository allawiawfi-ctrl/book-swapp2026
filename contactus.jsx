import React, { useState } from "react";
import "../styles/fonts.css";
import { db } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import emailjs from "@emailjs/browser";

export default function ContactSupport() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  // EmailJS settings
  const SERVICE_ID = "your_service_id";
  const TEMPLATE_ID = "your_template_id";
  const PUBLIC_KEY = "your_public_key";

  const handleSubmit = async (e) => {
    e.preventDefault();

    // เต ذخيرة الطلب داخل Firestore
    try {
      await addDoc(collection(db, "support_requests"), {
        name,
        email,
        subject,
        message,
        created_at: serverTimestamp(),
      });

      // إرسال البريد عبر EmailJS
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          name,
          email,
          subject,
          message,
        },
        PUBLIC_KEY
      );

      alert("✔️ تم إرسال طلب الدعم وتخزينه في النظام بنجاح!");

      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch (error) {
      alert("❌ حدث خطأ أثناء إرسال الطلب!");
      console.error(error);
    }
  };

  // 🎨 ألوان التصميم الملوكي (نفس اللي جبتهم)
  const primaryLight = "#C9B6D3";
  const primaryDark = "#6F42C1";
  const accentGold = "#C8A850";
  const glowLight = "#FDF5E6";

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6"
      style={{ backgroundColor: primaryLight }}
    >
      <div
        dir="rtl"
        className="max-w-lg w-full p-8 rounded-3xl shadow-2xl border transform transition-transform duration-500 hover:scale-[1.01]"
        style={{
          backgroundColor: glowLight,
          borderColor: primaryLight,
          boxShadow:
            "0 25px 50px -12px rgba(111, 66, 193, 0.4), 0 0 40px rgba(200, 168, 80, 0.2)",
        }}
      >
        <h2
          className="text-4xl font-serif text-center mb-2 tracking-wide font-bold"
          style={{ color: primaryDark }}
        >
          مركز الدعم الفني
        </h2>

        <h3
          className="text-xl font-medium text-center mb-4"
          style={{ color: accentGold }}
        >
          "Exchange Worlds, Discover Stories"
        </h3>

        <p
          className="text-center mb-8 font-medium"
          style={{ color: `${primaryDark}CC` }}
        >
          "نحن هنا لمساعدتك. إذا واجهت مشكلة في التبادل، أو لديك استفسار، يرجى
          ملء النموذج."
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* الاسم + البريد */}
          <div className="flex gap-4">
            <div className="w-1/2">
              <label className="text-base font-medium" style={{ color: primaryDark }}>
                الاسم
              </label>
              <input
                type="text"
                className="w-full rounded-lg px-4 py-2 bg-white Shadow-inner"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="w-1/2">
              <label className="text-base font-medium" style={{ color: primaryDark }}>
                البريد الإلكتروني
              </label>
              <input
                type="email"
                className="w-full rounded-lg px-4 py-2 bg-white Shadow-inner"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          {/* الموضوع */}
          <div>
            <label className="text-base font-medium" style={{ color: primaryDark }}>
              موضوع الرسالة
            </label>
            <input
              type="text"
              className="w-full rounded-lg px-4 py-2 bg-white shadow-inner"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              required
            />
          </div>

          {/* الرسالة */}
          <div>
            <label className="text-base font-medium" style={{ color: primaryDark }}>
              تفاصيل المشكلة / الرسالة
            </label>
            <textarea
              className="w-full rounded-lg px-4 py-2 bg-white shadow-inner"
              rows="5"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            ></textarea>
          </div>

          {/* زر الإرسال */}
          <button
            type="submit"
            className="w-full px-10 py-3 rounded-full font-semibold shadow-lg border-2 transition hover:scale-[1.05]"
            style={{
              color: glowLight,
              backgroundColor: primaryDark,
              borderColor: accentGold,
            }}
          >
            إرسال طلب الدعم 🚀
          </button>
        </form>
      </div>
    </div>
  );
}
