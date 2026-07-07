import React, { useState } from 'react';
import { 
  User, 
  Calendar, 
  MapPin, 
  GraduationCap, 
  BookOpen, 
  Moon, 
  Headphones, 
  Smartphone,
  Code2,
  Cpu,
  Heart,
  Sparkles,
  Terminal,
  Database,
  Layers,
  Network,
  Rocket
} from 'lucide-react';

export default function App() {
  // สเตตสำหรับควบคุมการเปลี่ยนหน้า (Tabs): 'about' หรือ 'education'
  const [activeTab, setActiveTab] = useState('about');

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f8fafc] via-[#f1f5f9] to-[#e2e8f0] flex items-center justify-center p-4 sm:p-8 font-sans text-slate-800">
      
      {/* คอนเทนเนอร์หลักแบบการ์ดแก้ว (Glassmorphism) */}
      <div className="max-w-4xl w-full bg-white/80 backdrop-blur-md rounded-[2rem] shadow-2xl overflow-hidden relative border border-white/60">
        
        {/* แบนเนอร์ด้านบนสุด */}
        <div className="h-44 sm:h-60 bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 relative overflow-hidden">
          {/* ลายเส้นตกแต่งแนว Tech */}
          <div className="absolute inset-0 opacity-10">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>
          
          {/* เอฟเฟกต์แสงไฟกลมๆ นุ่มๆ */}
          <div className="absolute top-10 left-10 w-32 h-32 bg-pink-500 rounded-full filter blur-[50px] opacity-40 animate-pulse"></div>
          <div className="absolute bottom-5 right-20 w-44 h-44 bg-cyan-400 rounded-full filter blur-[70px] opacity-35"></div>
        </div>

        {/* ส่วนข้อมูลฮีโร่ (รูปและชื่อด้านบน) */}
        <div className="px-6 sm:px-12 relative">
          <div className="relative flex flex-col sm:flex-row items-center sm:items-end -mt-20 sm:-mt-24 mb-6 sm:mb-8 gap-6">
            <div className="relative group">
              <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-3xl border-4 border-white shadow-2xl overflow-hidden bg-white flex items-center justify-center transform transition duration-300 group-hover:scale-105">
                {/* รูปอวาตาร์สไตล์ 3D นิสิตสาย Tech */}
                <img 
                  src="https://api.dicebear.com/7.x/notionists/svg?seed=Lalita&backgroundColor=c7d2fe" 
                  alt="Lalita Somsom" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-violet-600 to-indigo-600 text-white p-2.5 rounded-2xl shadow-lg border-2 border-white">
                <Code2 size={20} />
              </div>
            </div>
            
            <div className="text-center sm:text-left flex-1 pb-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-violet-100 text-violet-700 text-xs font-semibold rounded-full mb-2">
                <Sparkles size={12} className="animate-spin" />
                Computer Engineering
              </div>
              <h1 className="text-3xl sm:text-4xl font-black text-slate-800 tracking-tight">ลลิตา สมโสม</h1>
              <p className="text-slate-500 font-medium mt-1">
                นิสิตวิศวกรรมคอมพิวเตอร์ มหาวิทยาลัยกาฬสินธุ์
              </p>
            </div>
          </div>

          {/* ปุ่มควบคุมการสลับหน้า (Tabs Navigation) */}
          <div className="flex border-b border-slate-200 mb-8 p-1 bg-slate-100/80 rounded-2xl max-w-md mx-auto sm:mx-0">
            <button 
              onClick={() => setActiveTab('about')}
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold transition-all ${
                activeTab === 'about' 
                  ? 'bg-white text-violet-700 shadow-md' 
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <User size={16} />
              ข้อมูลส่วนตัว & ไลฟ์สไตล์
            </button>
            <button 
              onClick={() => setActiveTab('education')}
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold transition-all ${
                activeTab === 'education' 
                  ? 'bg-white text-indigo-700 shadow-md' 
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <GraduationCap size={18} />
              การศึกษา & ทักษะ
            </button>
          </div>

          {/* สลับเนื้อหาตามแท็บที่เลือก */}
          <div className="transition-all duration-300">
            {activeTab === 'about' ? (
              /* ================= หน้าที่ 1: ข้อมูลส่วนตัว & ไลฟ์สไตล์ ================= */
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 animate-fadeIn">
                
                {/* ฝั่งซ้าย: การ์ดโปรไฟล์ส่วนตัว */}
                <div className="md:col-span-1 space-y-6">
                  <div className="bg-gradient-to-br from-slate-50 to-white rounded-3xl p-6 border border-slate-100 shadow-sm">
                    <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                      <div className="p-1.5 bg-violet-100 text-violet-600 rounded-lg">
                        <User size={18} />
                      </div>
                      Personal Info
                    </h3>
                    
                    <ul className="space-y-4">
                      <li className="flex items-start gap-3">
                        <Calendar className="text-indigo-500 mt-1 flex-shrink-0" size={18} />
                        <div>
                          <span className="block text-xs font-semibold text-slate-400 uppercase">วันเกิด</span>
                          <span className="font-semibold text-slate-700">25 ธันวาคม 2550</span>
                        </div>
                      </li>
                      <li className="flex items-start gap-3">
                        <MapPin className="text-indigo-500 mt-1 flex-shrink-0" size={18} />
                        <div>
                          <span className="block text-xs font-semibold text-slate-400 uppercase">สถานที่เรียน / ที่อยู่</span>
                          <span className="font-semibold text-slate-700">จ.กาฬสินธุ์, ประเทศไทย</span>
                        </div>
                      </li>
                    </ul>
                  </div>

                  {/* คำคมประจำใจสไตล์เด็กเนิร์ดคอม */}
                  <div className="bg-gradient-to-r from-violet-50 to-fuchsia-50 rounded-3xl p-6 border border-violet-100 text-center">
                    <p className="text-sm italic text-violet-700 font-medium">
                      "Eat 🍽️, Sleep 💤, Read Novel 📖, and Code 💻"
                    </p>
                  </div>
                </div>

                {/* ฝั่งขวา: งานอดิเรกที่ชอบ */}
                <div className="md:col-span-2 space-y-6">
                  <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
                    <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
                      <div className="p-1.5 bg-pink-100 text-pink-500 rounded-lg">
                        <Heart size={18} />
                      </div>
                      งานอดิเรกสุดโปรด (Hobbies & Lifestyle)
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* อ่านนิยาย */}
                      <div className="flex items-center gap-4 p-4 rounded-2xl bg-amber-50/50 border border-amber-100 hover:shadow-md transition-all">
                        <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center flex-shrink-0">
                          <BookOpen size={24} />
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-800">อ่านนิยาย</h4>
                          <p className="text-xs text-slate-500">ท่องไปในโลกจินตนาการและตัวอักษร</p>
                        </div>
                      </div>

                      {/* นอนพักผ่อน */}
                      <div className="flex items-center gap-4 p-4 rounded-2xl bg-violet-50/50 border border-violet-100 hover:shadow-md transition-all">
                        <div className="w-12 h-12 bg-violet-100 text-violet-600 rounded-xl flex items-center justify-center flex-shrink-0">
                          <Moon size={24} />
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-800">นอนพักผ่อน</h4>
                          <p className="text-xs text-slate-500">ชาร์จพลังกายและพลังสมองให้เต็มร้อย</p>
                        </div>
                      </div>

                      {/* ฟังเพลง */}
                      <div className="flex items-center gap-4 p-4 rounded-2xl bg-pink-50/50 border border-pink-100 hover:shadow-md transition-all">
                        <div className="w-12 h-12 bg-pink-100 text-pink-600 rounded-xl flex items-center justify-center flex-shrink-0">
                          <Headphones size={24} />
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-800">ฟังเพลง</h4>
                          <p className="text-xs text-slate-500">เปิดบีทโปรดคลายเครียดเวลานั่งเรียน</p>
                        </div>
                      </div>

                      {/* ไถฟีด X */}
                      <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50/80 border border-slate-200 hover:shadow-md transition-all">
                        <div className="w-12 h-12 bg-slate-900 text-white rounded-xl flex items-center justify-center flex-shrink-0">
                          <Smartphone size={24} />
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-800">ไถฟีด X (Twitter)</h4>
                          <p className="text-xs text-slate-500">อัปเดตเทรนด์ เทคโนโลยี และข่าวสารประจำวัน</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            ) : (
              /* ================= หน้าที่ 2: การศึกษา & ทักษะวิศวกรรม ================= */
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 animate-fadeIn">
                
                {/* ฝั่งซ้าย: ประวัติการศึกษา */}
                <div className="md:col-span-1 space-y-6">
                  <div className="bg-gradient-to-br from-slate-50 to-white rounded-3xl p-6 border border-slate-100 shadow-sm">
                    <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
                      <div className="p-1.5 bg-indigo-100 text-indigo-600 rounded-lg">
                        <GraduationCap size={18} />
                      </div>
                      ประวัติการศึกษา
                    </h3>

                    <div className="relative pl-6 border-l-2 border-indigo-200 space-y-6">
                      {/* รายการประวัติ */}
                      <div className="relative">
                        <div className="absolute w-4 h-4 bg-indigo-600 rounded-full -left-[31px] top-1.5 border-4 border-white shadow"></div>
                        <span className="text-xs font-bold text-indigo-600 px-2 py-0.5 bg-indigo-50 rounded">ปัจจุบัน</span>
                        <h4 className="font-black text-slate-800 mt-1 text-base">มหาวิทยาลัยกาฬสินธุ์</h4>
                        <p className="text-sm text-slate-600">คณะวิศวกรรมศาสตร์</p>
                        <p className="text-xs text-slate-500 font-medium">สาขาวิศวกรรมคอมพิวเตอร์</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* ฝั่งขวา: ทักษะที่สนใจและการเรียนรู้ */}
                <div className="md:col-span-2 space-y-6">
                  <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
                    <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
                      <div className="p-1.5 bg-emerald-100 text-emerald-600 rounded-lg">
                        <Terminal size={18} />
                      </div>
                      วิชาและเทคโนโลยีที่สนใจ (Tech Interests)
                    </h3>

                    {/* ทักษะต่างๆ ของสายวิศวะคอม */}
                    <div className="space-y-4">
                      {/* ทักษะที่ 1 */}
                      <div>
                        <div className="flex justify-between text-sm font-bold text-slate-700 mb-1.5">
                          <span className="flex items-center gap-2">
                            <Code2 size={16} className="text-indigo-500" />
                            Computer Programming (Python / C++ / Web Dev)
                          </span>
                          <span className="text-indigo-600">กำลังศึกษา</span>
                        </div>
                        <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                          <div className="bg-gradient-to-r from-indigo-500 to-cyan-400 h-full rounded-full w-[65%]"></div>
                        </div>
                      </div>

                      {/* ทักษะที่ 2 */}
                      <div>
                        <div className="flex justify-between text-sm font-bold text-slate-700 mb-1.5">
                          <span className="flex items-center gap-2">
                            <Layers size={16} className="text-pink-500" />
                            Computer Hardware & Embedded Systems
                          </span>
                          <span className="text-pink-600">พื้นฐาน</span>
                        </div>
                        <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                          <div className="bg-gradient-to-r from-pink-500 to-orange-400 h-full rounded-full w-[45%]"></div>
                        </div>
                      </div>

                      {/* ทักษะที่ 3 */}
                      <div>
                        <div className="flex justify-between text-sm font-bold text-slate-700 mb-1.5">
                          <span className="flex items-center gap-2">
                            <Network size={16} className="text-amber-500" />
                            Computer Network & Internet of Things (IoT)
                          </span>
                          <span className="text-amber-600">สนใจเป็นพิเศษ</span>
                        </div>
                        <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                          <div className="bg-gradient-to-r from-amber-500 to-yellow-400 h-full rounded-full w-[55%]"></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* การ์ดเป้าหมายในอนาคต */}
                  <div className="bg-gradient-to-r from-slate-900 to-indigo-950 text-white rounded-3xl p-6 shadow-md relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                      <Rocket size={120} />
                    </div>
                    <div className="relative z-10">
                      <h4 className="text-base font-bold text-indigo-300 flex items-center gap-2 mb-2">
                        <Rocket size={18} />
                        Future Goal
                      </h4>
                      <p className="text-sm text-slate-200 leading-relaxed">
                        มุ่งมั่นพัฒนาความรู้ด้านการเขียนโค้ดและระบบฮาร์ดแวร์ เพื่อก้าวไปเป็นวิศวกรคอมพิวเตอร์ที่สามารถสร้างสรรค์เทคโนโลยีและนวัตกรรมใหม่ๆ ที่ช่วยตอบโจทย์การใช้ชีวิตของผู้คนในอนาคต!
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            )}
          </div>
          
        </div>
      </div>
    </div>
  );
}