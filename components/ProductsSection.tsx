"use client";

import { motion } from "framer-motion";
import { CheckCircle, ExternalLink, BookOpen, Video } from "lucide-react";
import Link from "next/link";

const products = [
  {
    id: "horcare",
    title: "HorCare",
    description: "ระบบจัดการหอพักที่ครบวงจรที่สุด บริหารงานง่าย ลดเวลาทำงาน",
    icon: <ExternalLink className="w-8 h-8 text-[#E60000]" />,
    features: ["จัดการห้องพัก", "ออกบิลอัตโนมัติ", "ระบบแจ้งซ่อม"],
    price: "ติดต่อสอบถาม",
    actionText: "เข้าสู่เว็บไซต์ HorCare",
    href: "https://horcare-landing.vercel.app/",
    isExternal: true,
  },
  {
    id: "ebook",
    title: "E-Book: สอนคนธรรมดาให้ไม่ธรรมดา",
    description: "เจาะลึกปรัชญา Mindset ด้านการใช้ชีวิตและการเงิน เพื่อยกระดับชีวิตคุณให้เหนือกว่า",
    icon: <BookOpen className="w-8 h-8 text-[#E60000]" />,
    features: ["Mindset ความมั่งคั่ง", "ปรัชญาการใช้ชีวิต", "เทคนิคการเงินที่ไม่มีสอนในโรงเรียน"],
    price: "฿990",
    actionText: "สั่งซื้อ E-Book",
    href: "#contact",
    isExternal: false,
    highlight: true,
  },
  {
    id: "course",
    title: "Course: ตัดต่อด้วยมือถือจาก 0",
    description: "เรียนรู้การตัดต่อวิดีโอด้วยมือถือเครื่องเดียว ตั้งแต่เริ่มต้นจนเป็นมืออาชีพ",
    icon: <Video className="w-8 h-8 text-[#E60000]" />,
    features: ["พื้นฐานการใช้เครื่องมือ", "เทคนิคลำดับภาพให้น่าสนใจ", "การใส่เอฟเฟกต์และเสียงแบบพรีเมียม"],
    price: "฿2,590",
    actionText: "สมัครเรียนคอร์สนี้",
    href: "#contact",
    isExternal: false,
  },
];

export default function ProductsSection() {
  return (
    <section id="products" className="py-24 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4"
          >
            Products & <span className="text-gradient-red">Services</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto text-lg"
          >
            เลือกบริการและผลิตภัณฑ์ที่ตอบโจทย์การพัฒนาตัวเองและธุรกิจของคุณ
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative bg-[#141414] rounded-2xl border ${
                product.highlight ? "border-[#E60000] shadow-[0_0_15px_rgba(230,0,0,0.15)]" : "border-[#262626]"
              } p-8 flex flex-col h-full hover:border-gray-500 transition-colors duration-300`}
            >
              {product.highlight && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#E60000] text-white text-xs font-bold px-3 py-1 rounded-full">
                  BEST SELLER
                </div>
              )}
              <div className="mb-6 bg-[#0A0A0A] w-16 h-16 rounded-xl border border-[#262626] flex items-center justify-center">
                {product.icon}
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">{product.title}</h3>
              <p className="text-gray-400 mb-6 flex-grow">{product.description}</p>
              
              <ul className="space-y-3 mb-8">
                {product.features.map((feature, i) => (
                  <li key={i} className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-brand-red mr-3 shrink-0" />
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <div className="mt-auto">
                <div className="text-3xl font-bold text-white mb-6">
                  {product.price}
                </div>
                <Link
                  href={product.href}
                  target={product.isExternal ? "_blank" : "_self"}
                  className={`w-full block text-center py-3 rounded-lg font-medium transition-all duration-300 ${
                    product.highlight 
                      ? "bg-[#E60000] hover:bg-[#990000] text-white shadow-[0_4px_14px_rgba(230,0,0,0.39)] hover:shadow-[0_6px_20px_rgba(230,0,0,0.23)]" 
                      : "bg-[#262626] hover:bg-[#333333] text-white"
                  }`}
                >
                  {product.actionText}
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
