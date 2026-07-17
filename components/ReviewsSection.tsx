"use client";

import { motion } from "framer-motion";
import { Star, PlayCircle } from "lucide-react";

const reviews = [
  {
    id: 1,
    name: "คุณสมชาย, เจ้าของหอพัก",
    content: "หลังจากใช้ HorCare และได้ดูคลิปวิดีโอแนะนำจากคุณ Zack ทำให้เข้าใจระบบง่ายขึ้นมากครับ งานตัดต่อดูเป็นมืออาชีพและสื่อสารได้ตรงจุด",
    rating: 5,
  },
  {
    id: 2,
    name: "คุณวิชาญ, นักธุรกิจ",
    content: "E-book สอนคนธรรมดาให้ไม่ธรรมดา เปิดโลกมุมมองเรื่องการเงินของผมมากครับ รู้สึกคุ้มค่าเกินราคาจริงๆ",
    rating: 5,
  },
  {
    id: 3,
    name: "Nong Nanny, Content Creator",
    content: "คอร์สสอนตัดต่อด้วยมือถือดีมากค่ะ จากคนไม่เป็นเลย ตอนนี้รับงานตัดต่อเป็นรายได้เสริมได้แล้ว สอนเข้าใจง่ายมาก",
    rating: 5,
  },
];

export default function ReviewsSection() {
  return (
    <section id="reviews" className="py-24 bg-[#050505] relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#E60000] opacity-[0.05] blur-[100px] rounded-full pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4"
          >
            Proof & <span className="text-gradient-red">Results</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto text-lg"
          >
            เสียงตอบรับจากผู้ใช้งานจริง และผลงานคุณภาพที่ผ่านมา
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-white mb-4 flex items-center">
              <PlayCircle className="w-8 h-8 text-[#E60000] mr-3" />
              ผลงานการตัดต่อวิดีโอ (HorCare)
            </h3>
            <p className="text-gray-400 mb-6">
              หนึ่งในผลงานชิ้นเอกที่ช่วยสร้างความน่าเชื่อถือให้กับระบบจัดการหอพัก HorCare ด้วยสไตล์การตัดต่อที่ทันสมัย ดึงดูดความสนใจ และเข้าใจง่าย
            </p>
            <div className="relative aspect-video bg-[#141414] rounded-xl border border-[#262626] overflow-hidden group cursor-pointer flex items-center justify-center">
              {/* Video Thumbnail Placeholder */}
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&q=80&w=1000')] bg-cover bg-center opacity-40 group-hover:opacity-30 transition-opacity duration-300"></div>
              <div className="relative z-10 w-20 h-20 bg-[#E60000] rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <PlayCircle className="w-10 h-10 text-white ml-1" />
              </div>
            </div>
          </motion.div>

          <div className="space-y-6">
            {reviews.map((review, index) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="bg-[#141414] border border-[#262626] p-6 rounded-xl hover:border-[#E60000]/50 transition-colors duration-300"
              >
                <div className="flex text-[#E60000] mb-3">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-gray-300 italic mb-4">"{review.content}"</p>
                <div className="font-medium text-white">- {review.name}</div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
