"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Bot, Brain, CloudRain, PenTool, Sprout } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <nav className="glass-nav fixed top-0 w-full z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer">
            <div className="w-10 h-10 bg-zinc-100 rounded-full flex items-center justify-center overflow-hidden text-xl">
              <span>🧑‍🚀</span>
            </div>
            <span className="font-bold text-xl tracking-tight text-zinc-900">
              Simri World
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-600">
            <a href="#" className="hover:text-zinc-900 transition-colors">Features</a>
            <a href="#" className="hover:text-zinc-900 transition-colors">Services</a>
            <a href="#" className="hover:text-zinc-900 transition-colors">Pricing</a>
            <a href="#" className="hover:text-zinc-900 transition-colors">FAQ</a>
          </div>

          <div className="flex items-center gap-4 text-sm font-medium">
            <a href="#" className="text-zinc-600 hover:text-zinc-900 transition-colors hidden sm:block">
              Sign In
            </a>
            <a href="#" className="px-5 py-2.5 rounded-full bg-zinc-900 text-white hover:bg-zinc-800 transition-colors">
              Get Started
            </a>
          </div>
        </div>
      </nav>

      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-white pt-24 pb-32">
          <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center gap-16">
            
            {/* Text Content */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex-1 text-center lg:text-left"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F3FDF8] border border-[#E6F4EA] text-[#1A8F5A] font-medium text-sm mb-8">
                <Sprout className="w-4 h-4" />
                나를 만나는 가장 안전한 시간
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-bold leading-[1.15] tracking-tight text-zinc-900 mb-6">
                당신의 글이, 당신을 이해하는<br className="hidden lg:block" />
                <span className="text-zinc-900">가장 깊은 지도입니다</span>
              </h1>
              
              <p className="text-lg lg:text-xl text-zinc-500 leading-relaxed mb-10 max-w-2xl mx-auto lg:mx-0">
                감정 일기와 표현적 글쓰기를 AI가 분석해 자기이해, 감정 패턴,<br className="hidden md:block" />
                관계 통찰, 성장 워크북으로 연결해드립니다.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-zinc-900 text-white font-medium hover:bg-zinc-800 transition-colors shadow-lg shadow-zinc-200">
                  무료로 시작하기
                </button>
                <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-zinc-700 font-medium border border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50 transition-colors">
                  서비스 데모 보기
                </button>
              </div>
            </motion.div>

            {/* Hero Image */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="flex-1 w-full max-w-lg lg:max-w-none relative"
            >
              <div className="relative aspect-square md:aspect-[4/3] w-full">
                <Image
                  src="/hero.png"
                  alt="Simri World Dashboard and Characters"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Middle Section */}
        <section className="bg-[#F8F6F2] py-32">
          <div className="max-w-7xl mx-auto px-6">
            
            <div className="text-center mb-20">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-zinc-200 text-zinc-700 font-medium text-sm mb-6 shadow-sm"
              >
                <Bot className="w-4 h-4 text-blue-500" />
                세루가 안내해드릴게요!
              </motion.div>
              
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-3xl lg:text-4xl font-bold tracking-tight text-zinc-900 mb-4"
              >
                왜 우리는 매일 생각하지만, 나를 잘 알지 못할까요?
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-zinc-500 text-lg"
              >
                수많은 생각 속에서 길을 잃지 않도록, 심리월드가 도와드립니다.
              </motion.p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Card 1 */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="bg-white rounded-3xl p-8 card-shadow"
              >
                <div className="w-12 h-12 rounded-full bg-[#E6F4EA] flex items-center justify-center mb-6">
                  <CloudRain className="w-6 h-6 text-[#1A8F5A]" />
                </div>
                <h3 className="text-xl font-bold text-zinc-900 mb-4 leading-snug">
                  감정은 쌓이지만<br/>정리되지 않음
                </h3>
                <p className="text-zinc-500 leading-relaxed text-sm">
                  답답한 마음을 안고 잠자리에 들지만, 다음 날이면 또 같은 감정이 반복됩니다.
                </p>
              </motion.div>

              {/* Card 2 */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-3xl p-8 card-shadow"
              >
                <div className="w-12 h-12 rounded-full bg-[#F3E8FD] flex items-center justify-center mb-6">
                  <PenTool className="w-6 h-6 text-[#9333EA]" />
                </div>
                <h3 className="text-xl font-bold text-zinc-900 mb-4 leading-snug">
                  일기는 쓰지만<br/>변화로 이어지지 않음
                </h3>
                <p className="text-zinc-500 leading-relaxed text-sm">
                  그저 있었던 일을 나열할 뿐, 내면의 진짜 목소리를 듣는 방법은 알기 어렵습니다.
                </p>
              </motion.div>

              {/* Card 3 */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="bg-white rounded-3xl p-8 card-shadow"
              >
                <div className="w-12 h-12 rounded-full bg-[#E8F0FE] flex items-center justify-center mb-6">
                  <Brain className="w-6 h-6 text-[#1A73E8]" />
                </div>
                <h3 className="text-xl font-bold text-zinc-900 mb-4 leading-snug">
                  상담은 필요하지만<br/>시작이 어려움
                </h3>
                <p className="text-zinc-500 leading-relaxed text-sm">
                  비용, 시간, 심리적 장벽 때문에 전문가를 찾아가는 첫 걸음이 무겁기만 합니다.
                </p>
              </motion.div>
            </div>
            
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#EAE8E2] py-16 text-center border-t border-zinc-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-center mb-6">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-2xl">
              <span>🧑‍🚀</span>
            </div>
          </div>
          <h4 className="text-xl font-bold text-zinc-900 mb-4">Simri World</h4>
          <p className="text-zinc-500 text-sm mb-8">
            © 2024 Simri World. Gentle Growth for a Better Self.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-zinc-500">
            <a href="#" className="hover:text-zinc-900 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-zinc-900 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-zinc-900 transition-colors">Security</a>
            <a href="#" className="hover:text-zinc-900 transition-colors">Help Center</a>
            <a href="#" className="hover:text-zinc-900 transition-colors">Contact Us</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
