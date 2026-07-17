"use client";

import { motion } from "framer-motion";
import { Link2, ExternalLink } from "lucide-react";
import Link from "next/link";

const socialLinks = [
  {
    name: "Instagram",
    username: "@puttipong_hrc",
    href: "https://www.instagram.com/puttipong_hrc/",
    icon: (
      <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
      </svg>
    ),
    gradient: "from-purple-500 via-pink-500 to-orange-500",
  },
  {
    name: "TikTok",
    username: "@zack_puttipong", // Placeholder, will let user know
    href: "#",
    icon: (
      <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
      </svg>
    ),
    gradient: "from-black via-[#25F4EE] to-[#FE2C55]",
  },
];

const managedBrands = [
  {
    name: "HorCare",
    role: "Admin & Content Editor",
    description: "ดูแลแบรนด์ บริหารเพจ และสร้างคอนเทนต์ทั้งในแพลตฟอร์ม Instagram และ TikTok",
    platforms: ["Instagram", "TikTok"],
  },
];

export default function SocialSection() {
  return (
    <section className="py-24 bg-[#0A0A0A] border-t border-[#141414]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4"
          >
            Connect & <span className="text-[#E60000]">Portfolio</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto text-lg"
          >
            ติดตามผลงาน คอนเทนต์ใหม่ๆ และธุรกิจที่ผมได้รับความไว้วางใจให้ดูแล
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Personal Channels */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-white mb-6 border-b border-[#262626] pb-4">Personal Channels</h3>
            <div className="space-y-4">
              {socialLinks.map((social, index) => (
                <Link key={index} href={social.href} target="_blank" className="block group">
                  <div className="bg-[#141414] border border-[#262626] rounded-xl p-4 flex items-center justify-between group-hover:border-gray-500 transition-colors duration-300">
                    <div className="flex items-center space-x-4">
                      <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${social.gradient} p-[2px] flex items-center justify-center`}>
                        <div className="bg-[#141414] w-full h-full rounded-md flex items-center justify-center group-hover:bg-transparent transition-colors duration-300">
                          {social.icon}
                        </div>
                      </div>
                      <div>
                        <div className="text-white font-bold">{social.name}</div>
                        <div className="text-gray-400 text-sm">{social.username}</div>
                      </div>
                    </div>
                    <ExternalLink className="w-5 h-5 text-gray-500 group-hover:text-white transition-colors" />
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Managed Brands */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-white mb-6 border-b border-[#262626] pb-4">Managed Brands</h3>
            <div className="space-y-4">
              {managedBrands.map((brand, index) => (
                <div key={index} className="bg-gradient-to-tr from-[#141414] to-[#1a1010] border border-[#E60000]/30 rounded-xl p-6 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#E60000] opacity-10 blur-[40px] rounded-full group-hover:opacity-20 transition-opacity"></div>
                  
                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="text-xl font-bold text-white">{brand.name}</h4>
                        <p className="text-[#E60000] font-medium text-sm mt-1">{brand.role}</p>
                      </div>
                    </div>
                    <p className="text-gray-400 mb-6 text-sm">{brand.description}</p>
                    
                    <div className="flex gap-2">
                      {brand.platforms.map((platform, i) => (
                        <span key={i} className="bg-[#262626] text-gray-300 text-xs px-3 py-1 rounded-full">
                          {platform}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
