"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-[#0A0A0A]">
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none"></div>
      
      {/* Red Gradient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#E60000] opacity-[0.15] blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center lg:text-left"
          >
            <div className="inline-block mb-4 px-3 py-1 rounded-full bg-[#141414] border border-[#262626] text-gray-300 text-sm font-medium">
              Admin of HorCare & Content Creator
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
              เปลี่ยนคนธรรมดา <br className="hidden md:block" />
              <span className="text-gradient-red">ให้ไม่ธรรมดา</span>
            </h1>
            <p className="text-gray-400 text-lg md:text-xl mb-8 max-w-2xl mx-auto lg:mx-0">
              ยกระดับความคิด การใช้ชีวิต และความมั่งคั่ง พร้อมปลดล็อกศักยภาพการสร้างคอนเทนต์และการตัดต่อวิดีโอจาก 0 สู่มืออาชีพ โดย Zack Puttipong
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4 mb-8">
              <Link
                href="#products"
                className="w-full sm:w-auto px-8 py-4 bg-[#E60000] hover:bg-[#990000] text-white rounded-lg font-bold transition-all duration-300 flex items-center justify-center group shadow-[0_0_20px_rgba(230,0,0,0.4)] hover:shadow-[0_0_30px_rgba(230,0,0,0.6)]"
              >
                ดูคอร์สเรียน & E-Book
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="#reviews"
                className="w-full sm:w-auto px-8 py-4 bg-[#141414] hover:bg-[#262626] border border-[#262626] text-white rounded-lg font-bold transition-colors duration-300 flex items-center justify-center"
              >
                <Play className="mr-2 h-5 w-5 text-gray-400" />
                ดูผลงานที่ผ่านมา
              </Link>
            </div>

            {/* Social Contact Channels */}
            <div className="flex items-center justify-center lg:justify-start gap-4">
              <p className="text-gray-500 text-sm font-medium mr-2">Contact :</p>
              <Link 
                href="https://www.instagram.com/puttipong_hrc/" 
                target="_blank"
                className="w-10 h-10 rounded-full bg-[#141414] border border-[#262626] flex items-center justify-center text-gray-400 hover:text-white hover:bg-gradient-to-br hover:from-purple-500 hover:via-pink-500 hover:to-orange-500 hover:border-transparent transition-all duration-300"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </Link>
              <Link 
                href="#" 
                target="_blank"
                className="w-10 h-10 rounded-full bg-[#141414] border border-[#262626] flex items-center justify-center text-gray-400 hover:text-white hover:bg-gradient-to-br hover:from-black hover:via-[#25F4EE] hover:to-[#FE2C55] hover:border-transparent transition-all duration-300"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
              </Link>
              <Link 
                href="#contact" 
                className="w-10 h-10 rounded-full bg-[#141414] border border-[#262626] flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#E60000] hover:border-[#E60000] transition-all duration-300"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                </svg>
              </Link>
            </div>
          </motion.div>

          {/* Image Placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-md lg:max-w-none lg:w-full aspect-[4/5] group"
          >
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-[#141414] to-[#262626] border border-[#262626] shadow-2xl flex items-center justify-center overflow-hidden group-hover:shadow-[0_0_40px_rgba(230,0,0,0.3)] group-hover:border-[#E60000]/50 transition-all duration-700">
                <Image 
                  src="/748745706_1396767118979644_6520216642683969759_n.jpg" 
                  alt="Zack Puttipong"
                  fill
                  className="object-cover object-center grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                  priority
                />
                
                {/* Red tint overlay that fades out on hover */}
                <div className="absolute inset-0 bg-[#E60000]/10 mix-blend-overlay group-hover:opacity-0 transition-opacity duration-700 z-10"></div>
                
                {/* Decorative corner accents that expand on hover */}
                <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-[#E60000] opacity-50 rounded-tl-2xl z-20 group-hover:w-8 group-hover:h-8 group-hover:border-t-4 group-hover:border-l-4 transition-all duration-500"></div>
                <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-[#E60000] opacity-50 rounded-br-2xl z-20 group-hover:w-8 group-hover:h-8 group-hover:border-b-4 group-hover:border-r-4 transition-all duration-500"></div>
              </div>

              {/* Floating Name Tag */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8, duration: 0.5, type: "spring" }}
                className="absolute -bottom-4 -left-4 sm:-left-8 bg-[#141414]/90 backdrop-blur-md border border-[#E60000] text-white px-6 py-4 rounded-xl shadow-[0_10px_40px_rgba(230,0,0,0.4)] z-30 flex items-center gap-3 group-hover:scale-105 group-hover:bg-[#E60000]/10 transition-all duration-500"
              >
                <div className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E60000] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-[#E60000]"></span>
                </div>
                <div>
                  <p className="text-sm text-gray-400 font-medium leading-none mb-1">Founder & Creator</p>
                  <p className="font-bold text-lg leading-none text-white">Zack Puttipong</p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
