"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Loader2 } from "lucide-react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    interest: "E-Book สอนคนธรรมดาให้ไม่ธรรมดา",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", interest: "E-Book สอนคนธรรมดาให้ไม่ธรรมดา", message: "" });
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#0A0A0A] relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#141414] border border-[#262626] rounded-2xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
          {/* Decorative glow */}
          <div className="absolute -top-32 -right-32 w-64 h-64 bg-[#E60000] opacity-20 blur-[80px] rounded-full pointer-events-none"></div>
          
          <div className="text-center mb-10 relative z-10">
            <motion.h2 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-white mb-4"
            >
              Ready to <span className="text-[#E60000]">Level Up?</span>
            </motion.h2>
            <p className="text-gray-400">
              ติดต่อสอบถาม สมัครคอร์สเรียน หรือซื้อ E-Book กรอกข้อมูลด้านล่างได้เลยครับ
            </p>
          </div>

          <motion.form 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            onSubmit={handleSubmit} 
            className="space-y-6 relative z-10"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">ชื่อ-นามสกุล</label>
                <input
                  type="text"
                  id="name"
                  required
                  className="w-full bg-[#0A0A0A] border border-[#262626] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#E60000] focus:ring-1 focus:ring-[#E60000] transition-colors"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">อีเมลติดต่อ</label>
                <input
                  type="email"
                  id="email"
                  required
                  className="w-full bg-[#0A0A0A] border border-[#262626] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#E60000] focus:ring-1 focus:ring-[#E60000] transition-colors"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label htmlFor="interest" className="block text-sm font-medium text-gray-300 mb-2">บริการที่สนใจ</label>
              <select
                id="interest"
                className="w-full bg-[#0A0A0A] border border-[#262626] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#E60000] focus:ring-1 focus:ring-[#E60000] transition-colors"
                value={formData.interest}
                onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
              >
                <option value="E-Book สอนคนธรรมดาให้ไม่ธรรมดา">E-Book: สอนคนธรรมดาให้ไม่ธรรมดา</option>
                <option value="Course ตัดต่อด้วยมือถือ">Course: ตัดต่อด้วยมือถือจาก 0</option>
                <option value="สอบถามบริการ HorCare">สอบถามเกี่ยวกับ HorCare</option>
                <option value="อื่นๆ">อื่นๆ</option>
              </select>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">ข้อความเพิ่มเติม (ถ้ามี)</label>
              <textarea
                id="message"
                rows={4}
                className="w-full bg-[#0A0A0A] border border-[#262626] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#E60000] focus:ring-1 focus:ring-[#E60000] transition-colors resize-none"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              ></textarea>
            </div>

            {status === "success" && (
              <div className="p-4 bg-green-500/10 border border-green-500/50 text-green-400 rounded-lg text-sm text-center">
                ส่งข้อความสำเร็จ! เราจะติดต่อกลับไปโดยเร็วที่สุด
              </div>
            )}
            
            {status === "error" && (
              <div className="p-4 bg-red-500/10 border border-red-500/50 text-red-400 rounded-lg text-sm text-center">
                เกิดข้อผิดพลาดในการส่งข้อความ โปรดลองใหม่อีกครั้ง
              </div>
            )}

            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full bg-[#E60000] hover:bg-[#990000] disabled:bg-[#990000] text-white font-bold py-4 rounded-lg flex items-center justify-center transition-colors duration-300 shadow-[0_0_15px_rgba(230,0,0,0.3)]"
            >
              {status === "loading" ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <Send className="w-5 h-5 mr-2" />
                  ส่งข้อความ
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
