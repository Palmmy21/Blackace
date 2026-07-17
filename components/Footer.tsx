import Image from "next/image";
import Link from "next/link";
import { Link2 } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] border-t border-[#262626] pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <Link href="/" className="text-2xl font-bold tracking-tighter">
              BLACK<span className="text-[#E60000]">ACE</span>
            </Link>
            <p className="text-gray-400 mt-2 text-sm max-w-sm text-center md:text-left">
              สอนคนธรรมดาให้ไม่ธรรมดา ยกระดับความคิด ชีวิต และการเงิน
            </p>
          </div>
          
          <div className="flex space-x-6">
            <a href="#" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 text-sm">
              <Link2 className="h-4 w-4" /> Facebook
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 text-sm">
              <Link2 className="h-4 w-4" /> Instagram
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 text-sm">
              <Link2 className="h-4 w-4" /> YouTube
            </a>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-[#262626] flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} BLACKACE by Zack Puttipong. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
