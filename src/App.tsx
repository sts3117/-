/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Sparkles, 
  Phone, 
  MessageSquare, 
  ArrowRight, 
  Heart, 
  Smile, 
  Droplets, 
  Check, 
  MapPin, 
  Calendar, 
  Search, 
  HelpCircle,
  ThumbsUp,
  Image,
  Award,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import PortfolioSlider from './components/PortfolioSlider';
import ContactModal from './components/ContactModal';

export default function App() {
  const [activeModal, setActiveModal] = useState<'phone' | 'kakao' | 'portfolio' | null>(null);
  const [selectedTip, setSelectedTip] = useState<number | null>(null);

  // Tips data (extremely concise and objective advice)
  const helperTips = [
    {
      id: 1,
      title: "1. 투명한 가격 범위 제시 💰",
      subtitle: "기본 단가가 보일 때 고객은 신뢰합니다.",
      content: "고객이 발길을 돌리는 결정적 이유는 가격 불투명함 때문입니다. 평수별 단가 하한선이나 기준 단가를 정직하게 공개하면 불필요한 문의 피로감이 해소됩니다."
    },
    {
      id: 2,
      title: "2. 가공되지 않은 백스테이지 현장 사진 🧑‍🤝‍🧑",
      subtitle: "진짜 일하는 우리 크루의 모습을 보여주세요.",
      content: "인터넷 포털의 가짜 모델 광고사진 대신, 실제 미소 짓는 우리 팀원들의 유니폼 현장 사진을 보여줌으로써 신뢰도를 극대화할 수 있습니다."
    },
    {
      id: 3,
      title: "3. 명시적인 안심 보증서 노출 🛡️",
      subtitle: "A/S 및 미흡 시 무상 케어 배너",
      content: "만족하지 못할 시 24시간 내 무상 재방문 보증, 영업배상책임보험 가입 여부를 명시해 두어 타사와의 경쟁에서 무조건적인 선택 우위를 점하세요."
    }
  ];

  const handleOpenModal = (type: 'phone' | 'kakao' | 'portfolio') => {
    setActiveModal(type);
  };

  return (
    <div className="min-h-screen bg-neutral-50/50 flex flex-col items-center justify-start text-gray-800 font-sans tracking-tight antialiased" id="landing-page-root">
      
      {/* Decorative Floating Bubbles & Sparkles (Pure HTML + Tailwind) */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[12%] left-[4%] w-12 h-12 bg-emerald-100/30 rounded-full animate-float blur-[1px]" />
        <div className="absolute top-[45%] right-[6%] w-16 h-16 bg-yellow-100/40 rounded-full animate-float [animation-delay:1.5s] blur-[2px]" />
        <div className="absolute bottom-[20%] left-[8%] w-10 h-10 bg-emerald-100/20 rounded-full animate-float [animation-delay:3s] blur-[1px]" />
        
        {/* Decorative sparkles */}
        <div className="absolute top-[28%] right-[10%] opacity-40 animate-pulse text-yellow-400">
          <Sparkles className="w-8 h-8" />
        </div>
        <div className="absolute bottom-[35%] left-[5%] opacity-30 animate-pulse text-emerald-400">
          <Sparkles className="w-6 h-6" />
        </div>
      </div>

      {/* Mobile-First Centered Container (Responsive max-w-lg to look great on desktop while preserving cozy vertical flow) */}
      <div className="w-full max-w-md bg-white min-h-screen shadow-xl border-x border-gray-100 relative z-10 flex flex-col justify-between overflow-hidden">
        
        {/* Main Header / Top Bar */}
        <header className="sticky top-0 bg-white/90 backdrop-blur-md border-b border-gray-100/80 px-5 py-4 flex items-center justify-between z-30 transition-all">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 font-bold text-base shadow-sm">
              🧼
            </div>
            <div>
              <span className="font-display text-base text-gray-900 leading-tight block">반짝웹 에이전시</span>
              <span className="text-[9px] text-emerald-600 font-bold block -mt-0.5">청소업체 홈페이지 전문</span>
            </div>
          </div>
          
          <a 
            href="tel:050-6905-3117"
            className="text-xs bg-emerald-50 text-emerald-700 font-bold px-3 py-1.5 rounded-full hover:bg-emerald-100 transition-all inline-flex items-center gap-1 cursor-pointer"
            id="top-quick-callback-button"
          >
            <Phone className="w-3 h-3" />
            문의하기 ☎️
          </a>
        </header>

        {/* Floating Consultation Trigger (Bottom Right of mobile frame) */}
        <div className="fixed bottom-6 right-4 sm:right-auto sm:transform sm:translate-x-[155px] z-40">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => handleOpenModal('kakao')}
            className="bg-yellow-400 hover:bg-yellow-500 text-[#3c2a1e] font-bold p-3.5 rounded-full shadow-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer border border-yellow-300 relative group animate-float"
            id="floating-cta-button"
            title="카톡 문의"
          >
            <span className="absolute -top-7 right-0 text-[10px] bg-slate-900 text-white font-extrabold px-2 py-0.5 rounded-full whitespace-nowrap shadow-sm">
              3초 즉시답변 💬
            </span>
            <MessageSquare className="w-6 h-6 fill-[#3c2a1e] text-[#3c2a1e]" />
          </motion.button>
        </div>

        {/* Page Content View */}
        <main className="flex-1">
          
          {/* HERO SECTION */}
          <section className="px-5 pt-8 pb-10 bg-gradient-to-b from-[#fbfdfc] via-[#f0f9f4]/45 to-white relative" id="hero-section">
            
            {/* Soft Sun Glow visual in background */}
            <div className="absolute top-10 right-4 w-28 h-28 rounded-full bg-yellow-200/20 blur-2xl pointer-events-none" />

            <div className="space-y-4">
              {/* Badge */}
              <div className="inline-flex items-center gap-1.5 bg-emerald-50 border border-emerald-100 text-[10px] font-bold text-emerald-800 px-3 py-1 rounded-full shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600 fill-emerald-600" />
                <span>청소업체 전문 홈페이지 제작</span>
              </div>

              {/* Headline */}
              <h1 className="text-2xl font-display text-gray-950 font-extrabold leading-tight tracking-tight">
                전화 문의와 예약을 <br />
                <span className="text-emerald-600 underline decoration-yellow-300 decoration-wavy decoration-2 underline-offset-4">확실하게 2배 더</span> 많이 모으세요.
              </h1>

              {/* Subtitle */}
              <p className="text-sm text-gray-800 leading-relaxed font-sans font-medium">
                블로그, 당근마켓 광고를 보던 손님이 최종 결정을 내리는 <strong className="font-extrabold text-emerald-700">핵심 공식 홈페이</strong>를 완벽하게 제작합니다.
              </p>

              {/* Decorative Card Illustration with 5 Sample Links */}
              <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm relative overflow-hidden mt-6">
                <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50/50 rounded-full blur-xl pointer-events-none" />
                
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-2xl bg-[#f0fdf4] flex items-center justify-center text-lg shadow-sm">
                    ✨
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-600 block font-mono font-bold uppercase tracking-wider">CleanWeb Studio</span>
                    <h3 className="text-sm font-extrabold text-gray-950">예약률 극대화를 위한 맞춤 설계 (샘플)</h3>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100 flex flex-col gap-4">
                  <div>
                    <span className="text-[11px] font-extrabold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md inline-block mb-2 flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-emerald-600 fill-emerald-600" />
                      실시간 최적화 실속형 (BASIC TYPE)
                    </span>
                    <div className="grid grid-cols-2 gap-2 mt-1">
                      <a
                        href="https://cleanwebstudiobasic01.netlify.app/"
                        target="_blank"
                        rel="noreferrer noopener"
                        className="bg-white border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/20 text-slate-800 font-extrabold p-3 rounded-xl flex flex-col justify-center text-left transition-all active:scale-[0.98] group cursor-pointer shadow-sm"
                      >
                        <span className="text-[11px] text-slate-900 font-extrabold flex items-center justify-between w-full">
                          기본 타입 01 🔗
                          <ArrowRight className="w-3 h-3 opacity-60 group-hover:translate-x-1 transition-transform text-emerald-600" />
                        </span>
                        <span className="text-[9px] text-slate-500 font-semibold mt-0.5">화이트 클린</span>
                      </a>
                      <a
                        href="https://cleanwebstudiobasic02.netlify.app/"
                        target="_blank"
                        rel="noreferrer noopener"
                        className="bg-white border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/20 text-slate-800 font-extrabold p-3 rounded-xl flex flex-col justify-center text-left transition-all active:scale-[0.98] group cursor-pointer shadow-sm"
                      >
                        <span className="text-[11px] text-slate-900 font-extrabold flex items-center justify-between w-full">
                          기본 타입 02 🔗
                          <ArrowRight className="w-3 h-3 opacity-60 group-hover:translate-x-1 transition-transform text-emerald-600" />
                        </span>
                        <span className="text-[9px] text-slate-500 font-semibold mt-0.5">그린 네이처</span>
                      </a>
                      <a
                        href="https://cleanwebstudiobasic03.netlify.app/"
                        target="_blank"
                        rel="noreferrer noopener"
                        className="bg-white border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/20 text-slate-800 font-extrabold p-3 rounded-xl flex flex-col justify-center text-left transition-all active:scale-[0.98] group cursor-pointer shadow-sm"
                      >
                        <span className="text-[11px] text-slate-900 font-extrabold flex items-center justify-between w-full">
                          기본 타입 03 🔗
                          <ArrowRight className="w-3 h-3 opacity-60 group-hover:translate-x-1 transition-transform text-emerald-600" />
                        </span>
                        <span className="text-[9px] text-slate-500 font-semibold mt-0.5">심플 미니멀</span>
                      </a>
                      <a
                        href="https://cleanwebstudiobasic04.netlify.app/"
                        target="_blank"
                        rel="noreferrer noopener"
                        className="bg-white border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/20 text-slate-800 font-extrabold p-3 rounded-xl flex flex-col justify-center text-left transition-all active:scale-[0.98] group cursor-pointer shadow-sm"
                      >
                        <span className="text-[11px] text-slate-900 font-extrabold flex items-center justify-between w-full">
                          기본 타입 04 🔗
                          <ArrowRight className="w-3 h-3 opacity-60 group-hover:translate-x-1 transition-transform text-emerald-600" />
                        </span>
                        <span className="text-[9px] text-slate-500 font-semibold mt-0.5">클린 스페이스</span>
                      </a>
                    </div>
                  </div>

                  <div>
                    <span className="text-[11px] font-extrabold text-amber-800 bg-amber-50 px-2 py-0.5 rounded-md inline-block mb-1.5 flex items-center gap-1">
                      👑 맞춤형 비지니스 (STANDARD TYPE)
                    </span>
                    <a
                      href="https://cleanwebstudiostandard.netlify.app/"
                      target="_blank"
                      rel="noreferrer noopener"
                      className="w-full bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white font-extrabold py-3 px-4 rounded-xl flex items-center justify-between transition-all active:scale-[0.99] group cursor-pointer shadow-md"
                    >
                      <div className="flex flex-col text-left">
                        <span className="text-xs font-bold text-white flex items-center gap-1">
                          스탠다드 타입 🔗
                        </span>
                        <span className="text-[9px] text-emerald-100 font-medium leading-tight">스토리텔링과 브랜드 가치를 극대화한 예약 집중형</span>
                      </div>
                      <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
                    </a>
                  </div>

                  <div className="mt-1 flex flex-wrap justify-center gap-1.5 pt-1 text-[10px] text-gray-500 font-semibold">
                    <span className="bg-slate-50 border border-slate-200 px-2 py-1 rounded-lg">📱 HTML5 반응형 100%</span>
                    <span className="bg-slate-50 border border-slate-200 px-2 py-1 rounded-lg">✍️ 1:1 맞춤 기획</span>
                  </div>
                </div>
              </div>

            </div>
          </section>

          {/* WHY CHOOSE US SECTION */}
          <section className="px-5 py-8 bg-white border-y border-gray-50" id="story-section">
            <span className="text-emerald-600 text-[9px] font-bold bg-emerald-50 px-2 py-0.5 rounded-full inline-block mb-2 uppercase tracking-wide">
              Why web homepage?
            </span>
            <h2 className="font-display text-lg text-slate-900 font-extrabold mb-4">
              왜 공식 대표 홈페이지가 필요할까요?
            </h2>
            
            <div className="space-y-4">
              <div className="flex gap-3">
                <span className="text-emerald-600 font-extrabold text-sm mt-0.5">✓</span>
                <p className="text-sm text-gray-800 leading-relaxed font-medium">
                  <strong className="text-gray-950 block font-extrabold text-sm mb-0.5">객관적인 고객 신뢰감 형성</strong>
                  단순한 블로그 글보다 단정한 전용 웹사이트를 제공할 때 신인도와 전문성이 월등히 높게 인지됩니다.
                </p>
              </div>
              <div className="flex gap-3">
                <span className="text-emerald-600 font-extrabold text-sm mt-0.5">✓</span>
                <p className="text-sm text-gray-800 leading-relaxed font-medium">
                  <strong className="text-gray-950 block font-extrabold text-sm mb-0.5">이탈 없는 예약 의사결정</strong>
                  안심 보증과 투명한 기준 단가 안내가 한눈에 잘 보여, 복잡한 협의 없이 즉각적인 전화 문의로 이어집니다.
                </p>
              </div>
            </div>
          </section>

          {/* INTERACTIVE COMPARISON SECTION */}
          <section className="px-5 py-8 bg-[#fbfdfc]" id="portfolio-demo-section">
            <PortfolioSlider />
          </section>

          {/* BRAND SHOWCASE SECTION */}
          <section className="px-5 py-8 bg-white border-b border-gray-100" id="brand-showcase-section">
            <div className="mb-5 text-center">
              <span className="text-emerald-700 text-[10px] font-extrabold bg-[#f0fdf4] px-3 py-1 rounded-full inline-block">
                성공 전략 🏆
              </span>
              <h3 className="font-display text-lg text-slate-900 font-extrabold mt-2">
                예약을 유도하는 3가지 디자인 장치
              </h3>
            </div>
            
            <div className="space-y-3">
              <div className="border border-slate-150 rounded-2xl p-4.5 bg-gradient-to-r from-emerald-50/15 to-transparent flex items-start gap-3">
                <span className="text-lg bg-emerald-50 rounded-lg p-2 shadow-sm">✍️</span>
                <div>
                  <h4 className="text-sm font-extrabold text-[#111827]">01. 1:1 진실된 브랜드 스토리 기획</h4>
                  <p className="text-xs text-gray-700 mt-1 leading-relaxed font-semibold">사장님의 청소 철학과 실제 작업 현장을 진솔하게 담아 고객 신뢰를 구축합니다.</p>
                </div>
              </div>
              <div className="border border-slate-150 rounded-2xl p-4.5 bg-gradient-to-r from-rose-50/15 to-transparent flex items-start gap-3">
                <span className="text-lg bg-rose-50 rounded-lg p-2 shadow-sm">📱</span>
                <div>
                  <h4 className="text-sm font-extrabold text-[#111827]">02. 초고속 모바일 반응형 최적화</h4>
                  <p className="text-xs text-gray-700 mt-1 leading-relaxed font-semibold">스마트폰 화면에 어긋남 없이 밀착 최적화되어 빠른 상세 정보를 전달합니다.</p>
                </div>
              </div>
              <div className="border border-slate-150 rounded-2xl p-4.5 bg-gradient-to-r from-amber-50/15 to-transparent flex items-start gap-3">
                <span className="text-lg bg-amber-50 rounded-lg p-2 shadow-sm">🛡️</span>
                <div>
                  <h4 className="text-sm font-extrabold text-[#111827]">03. 안심보증 장치 전면 노출</h4>
                  <p className="text-xs text-gray-700 mt-1 leading-relaxed font-semibold">A/S 보증과 안심 책임 보험 마크 배치를 통해 고객의 마음을 열어 줍니다.</p>
                </div>
              </div>
            </div>
          </section>

          {/* STYLED TIPS (Helpful Neighbor) */}
          <section className="px-5 py-8 bg-gradient-to-b from-white to-[#fdfefa]" id="tips-section">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 rounded-full bg-yellow-100 flex items-center justify-center text-xs text-yellow-700">
                💡
              </div>
              <h3 className="font-display text-lg text-slate-900 font-extrabold">
                청소업체 문의가 <span className="text-emerald-600 underline decoration-[#fef08a] decoration-2 underline-offset-4">늘어나는 3가지 비결</span>
              </h3>
            </div>
            
            <p className="text-xs text-gray-800 font-semibold mb-5 leading-relaxed">
              웹사이트나 블로그 등 고객을 만나는 곳에 꼭 담아두어야 할 핵심 안심 요소입니다.
            </p>

            <div className="space-y-3">
              {helperTips.map((tip, idx) => (
                <div 
                  key={tip.id}
                  className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm hover:border-yellow-100 transition-all"
                >
                  <button
                    onClick={() => setSelectedTip(selectedTip === idx ? null : idx)}
                    className="w-full flex justify-between items-center text-left font-sans text-sm font-semibold text-gray-800 focus:outline-none cursor-pointer"
                    id={`tip-accordion-btn-${idx}`}
                  >
                    <div className="pr-2">
                      <p className="text-slate-900 text-xs font-semibold">{tip.title}</p>
                      <p className="text-[11px] text-emerald-600 font-medium mt-0.5">{tip.subtitle}</p>
                    </div>
                    <ChevronRight className={`w-4 h-4 text-gray-400 flex-shrink-0 transition-transform ${selectedTip === idx ? 'transform rotate-90' : ''}`} />
                  </button>
                  
                  <AnimatePresence>
                    {selectedTip === idx && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden mt-3 text-xs text-gray-750 font-medium leading-relaxed pt-2 border-t border-gray-50 space-y-2.5"
                      >
                        <p className="text-gray-800 font-semibold">{tip.content}</p>
                        <p className="bg-[#f0fdf4] text-emerald-900 text-xs p-2.5 rounded-xl font-bold border border-emerald-100">
                          💡 반짝웹이 제공하는 모든 사이트 빌드에는 이 3가지 신뢰 조건이 기본적으로 녹아들어 있습니다.
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </section>

          {/* CONTACT BOX / MAIN CALL-TO-ACTION SECTION */}
          <section className="px-5 py-10 bg-[#fbfcfb] border-t border-gray-50" id="cta-box-section">
            <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm text-center space-y-5 relative">
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-yellow-400 text-teal-950 text-[9px] font-extrabold px-3 py-1 rounded-full shadow-sm">
                무료 기획 설계 제공 🎁
              </div>

              <div className="space-y-1.5 pt-2">
                <p className="text-emerald-700 text-xs font-extrabold font-sans">
                  "확실하게 검증된 전문가와 함께하세요"
                </p>
                <h3 className="font-display text-lg text-gray-950 font-extrabold leading-tight">
                  지금 연락주시면 전문 <br />
                  <span className="text-emerald-600">대표 홈페이지 맞춤 설계안</span>을 무료로 드립니다!
                </h3>
                <p className="text-xs text-gray-700 font-semibold leading-relaxed max-w-sm mx-auto">
                  전화가 편하시다면 바로 전화를, 온라인 문의가 편하시다면 카카오톡으로 부담 없이 편하게 물어보세요.
                </p>
              </div>

              {/* CTAs BUTTON BLOCK - soft, large, friendly rounded buttons */}
              <div className="space-y-2.5 pt-2">
                {/* 1. Phone CTA */}
                <button
                  onClick={() => handleOpenModal('phone')}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-2xl shadow-md hover:shadow-lg flex items-center justify-center gap-2.5 transition-all text-sm group cursor-pointer"
                  id="phone-cta-button"
                >
                  <Phone className="w-4 h-4 fill-white text-emerald-600 bg-white p-0.5 rounded-full" />
                  친절한 전화 상담 받기
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>

                {/* 2. Kakao CTA */}
                <button
                  onClick={() => handleOpenModal('kakao')}
                  className="w-full bg-[#fef08a] hover:bg-[#fde047] text-yellow-950 font-bold py-4 rounded-2xl shadow-sm flex items-center justify-center gap-2.5 transition-all text-sm group cursor-pointer border border-[#fef08a]"
                  id="kakao-cta-button"
                >
                  <MessageSquare className="w-4 h-4 text-amber-950" />
                  카톡으로 편하게 물어보기
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>

                {/* 3. Portfolio Site Link (pointing to ViewPpom Studio) */}
                <button
                  onClick={() => handleOpenModal('portfolio')}
                  className="w-full bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-slate-950 font-semibold py-3.5 rounded-2xl flex items-center justify-center gap-1.5 transition-all text-xs border border-gray-200 cursor-pointer"
                  id="portfolio-cta-btn"
                >
                  <Award className="w-4 h-4 text-emerald-600" />
                  구경만 해도 도움 되는 포트폴리오 사이트 💎
                </button>
              </div>

              <div className="pt-2 text-xs text-gray-700 font-bold bg-slate-50 py-1.5 rounded-xl">
                "성공적인 온라인 사무실 준비를 든든하게 도와드립니다."
              </div>
            </div>
          </section>

          {/* VISUAL SHOWCASE ACCORDION FOR VIEWPPOm */}
          <section className="px-5 pb-12 bg-white text-center">
            <div className="w-full bg-slate-50/70 rounded-2xl p-4 border border-slate-100/80 flex flex-col items-center justify-center space-y-1.5">
              <span className="text-[9px] text-gray-400 font-mono tracking-wider">COLLABORATING WITH</span>
              <div className="flex items-center gap-1">
                <span className="text-xs font-bold text-gray-700">ViewPpom Studio</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span className="text-[10px] text-emerald-600 font-semibold">정식 에이전시 파트너</span>
              </div>
              <p className="text-xs text-gray-700 font-semibold leading-relaxed px-2">
                최고의 예약율 보장 템플릿과 노하우를 바탕으로 독창적이고 우수한 품질을 제공합니다.
              </p>
            </div>
          </section>

        </main>

        {/* Footer info containing gentle support message */}
        <footer className="bg-slate-900 text-slate-400 px-5 py-8 text-center border-t border-slate-800 space-y-4">
          <div className="flex justify-center gap-1.5 items-center">
            <span className="text-yellow-400 text-sm">🧹</span>
            <span className="font-display text-white text-sm">반짝웹 스튜디오 대표사무실</span>
          </div>
          
          <div className="text-[10px] text-slate-500 space-y-1 pl-1 text-left sm:text-center leading-relaxed">
            <p>상호명: 반짝웹스튜디오 (CleanWeb Studio)</p>
            <p>대표자: 기획 및 개발 개발팀장 | 주소: 서울특별시 마포구 공덕 뷰뽐타워 5층</p>
            <p>전문분야: 입주청소, 준공청소, 특수청소, 법인청소 모바일 퍼스트 맞춤형 고성능 예약 반응형 사이트 전문</p>
          </div>

          <div className="pt-4 border-t border-slate-800/80 flex flex-col items-center justify-center text-[10px] text-slate-600 gap-1 select-none">
            <p className="flex items-center gap-1">
              <Smile className="w-3.5 h-3.5 text-emerald-500" />
              대한민국의 모든 청소 브랜드 사장님들의 번창을 뜨겁게 응원합니다.
            </p>
            <p>© CleanWeb Studio & ViewPpom Studio. All Rights Reserved.</p>
          </div>
        </footer>

        {/* Interactive Overlay Modals Container */}
        <ContactModal 
          type={activeModal} 
          onClose={() => setActiveModal(null)} 
        />

      </div>
    </div>
  );
}
