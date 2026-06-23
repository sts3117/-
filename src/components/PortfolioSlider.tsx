/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sparkles, HelpCircle, ArrowRight, Eye, CheckCircle2, ShieldAlert, BadgeCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function PortfolioSlider() {
  const [activeTab, setActiveTab] = useState<'before' | 'after'>('after');

  return (
    <div className="w-full bg-[#fcfcfc] rounded-3xl p-6 border border-gray-100 shadow-sm relative overflow-hidden" id="before-after-section">
      {/* Decorative bubble gradient */}
      <div className="absolute -top-10 -right-10 w-24 h-24 rounded-full bg-emerald-50 opacity-60 blur-xl pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-28 h-28 rounded-full bg-yellow-50 opacity-60 blur-xl pointer-events-none" />

      <div className="flex flex-col items-center text-center mb-6">
        <span className="bg-[#f0fdf4] text-emerald-700 text-xs font-semibold px-3 py-1 rounded-full border border-emerald-100 mb-2">
          눈으로 바로 확인하기 ✨
        </span>
        <h3 className="font-display text-2xl text-gray-900 leading-snug">
          내 가게의 온라인 첫인상, <br />
          <span className="text-emerald-600 underline decoration-yellow-300 decoration-wavy decoration-2 underline-offset-4">어떻게 보여야 할까요?</span>
        </h3>
        <p className="text-sm text-gray-500 mt-2">
          고객이 업체를 선택할 때 안심하는 포인트를 정밀 비교해보세요.
        </p>
      </div>

      {/* Tabs Switcher */}
      <div className="flex p-1 bg-gray-100 rounded-xl mb-6">
        <button
          onClick={() => setActiveTab('before')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium rounded-lg transition-all ${
            activeTab === 'before'
              ? 'bg-white text-gray-700 shadow-sm font-semibold'
              : 'text-gray-400 hover:text-gray-600'
          }`}
          id="tab-before-button"
        >
          <ShieldAlert className="w-4 h-4 text-amber-500" />
          블로그 / 전단지만 돌릴 때
        </button>
        <button
          onClick={() => setActiveTab('after')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium rounded-lg transition-all ${
            activeTab === 'after'
              ? 'bg-emerald-600 text-white shadow-md font-semibold'
              : 'text-gray-500 hover:text-gray-700'
          }`}
          id="tab-after-button"
        >
          <Sparkles className="w-4 h-4 text-yellow-300 animate-pulse" />
          ‘이쁜 웹 홈페이지’가 있을 때
        </button>
      </div>

      {/* Frame Container */}
      <div className="relative border border-gray-200/80 rounded-2xl bg-white shadow-inner overflow-hidden min-h-[350px]">
        {/* Mock Browser Topbar */}
        <div className="bg-gray-50 border-b border-gray-200 px-4 py-2.5 flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-400 block" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 block" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-400 block" />
          </div>
          <div className="flex-1 bg-white border border-gray-200 rounded-md text-[11px] text-gray-400 px-3 py-0.5 text-center truncate font-mono select-none">
            {activeTab === 'before' ? 'naver.com/my-cleaning-blog' : 'https://clean-sparkle.com'}
          </div>
        </div>

        {/* Dynamic Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'before' ? (
            <motion.div
              key="before"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="p-5"
            >
              {/* Header Profile Mock */}
              <div className="flex items-center gap-3 border-b border-gray-100 pb-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-500 font-mono">
                  BLOG
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-800">반짝반짝 클린하우스 (네이버 블로그)</h4>
                  <p className="text-[10px] text-gray-400">조회수 23 | 이웃 1명</p>
                </div>
              </div>

              {/* Problem Visuals */}
              <div className="space-y-3">
                <div className="bg-amber-50/50 border border-amber-200/80 rounded-xl p-3.5 text-xs text-amber-900 leading-relaxed">
                  <div className="font-semibold text-amber-800 flex items-center gap-1.5 mb-1">
                    <span className="text-amber-500 font-bold">⚠️</span> 고객이 이탈하는 결정적 이유
                  </div>
                  "블로그 글은 좋은데... <span className="font-semibold bg-amber-100 px-0.5">정말 믿을 수 있는 사업자인가?</span> 가격은 대체 얼마지? 
                  비어있는 일정 확인은 일일이 쪽지나 문자로 물어봐야 하나? 아, 귀찮은데 다른 데 알아볼까..."
                </div>

                <div className="space-y-1.5 pt-1">
                  <div className="flex items-start gap-2 text-xs text-gray-500">
                    <span className="text-red-400 mt-0.5">✕</span>
                    <span>포털 사이트의 수많은 광고글 사이에 내 글이 묻힘</span>
                  </div>
                  <div className="flex items-start gap-2 text-xs text-gray-500">
                    <span className="text-red-400 mt-0.5">✕</span>
                    <span>불투명한 단가표로 "전화해서 물어보세요"에 숨이 턱 막힘</span>
                  </div>
                  <div className="flex items-start gap-2 text-xs text-gray-500">
                    <span className="text-red-400 mt-0.5">✕</span>
                    <span>신뢰할 만한 인증 마크나 전문 장비 소개가 어수선하게 분산됨</span>
                  </div>
                </div>

                {/* Simulated visitor frustration bubble */}
                <div className="bg-gray-50 rounded-xl p-3 mt-4 text-center">
                  <span className="text-[11px] text-gray-400 italic block">
                    "방문자 100명 중 문턱을 넘어 전화를 거는 고객은 단 1명뿐..."
                  </span>
                  <div className="mt-2 text-xs font-bold text-amber-600 bg-amber-50 py-1 rounded">
                    평균 고객 신뢰도 : 약 15% 미만 😞
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="after"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="p-5"
            >
              {/* Header UI Mock */}
              <div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-4">
                <div className="flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center text-[10px] text-emerald-600 font-bold">✨</span>
                  <span className="text-xs font-bold text-gray-800">반짝홈케어</span>
                </div>
                <span className="bg-emerald-500 text-white text-[9px] font-semibold px-2 py-0.5 rounded-full">
                  예약가능
                </span>
              </div>

              {/* Solution Visuals */}
              <div className="space-y-3">
                <div className="bg-emerald-50/40 border border-emerald-100 rounded-xl p-4 text-xs text-emerald-950">
                  <div className="font-semibold text-emerald-800 flex items-center gap-1.5 mb-1">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                    <span>신뢰를 안겨주는 단정한 ‘메인 지점’</span>
                  </div>
                  "블로그를 보고 흥미가 생긴 고객들이 내 웹사이트에 내리자마자 
                  <strong className="text-emerald-700"> 투명한 가격 정책, 반짝이는 전후 사진, 친절한 보증 혜택</strong>을 정돈된 디자인으로 한눈에 보고 안심하며 곧바로 전화를 겁니다!"
                </div>

                <div className="grid grid-cols-2 gap-2 mt-2">
                  <div className="bg-emerald-50/20 border border-emerald-100 p-2.5 rounded-xl text-center">
                    <span className="text-[11px] font-semibold text-emerald-800 block">원터치 문의상담 📞</span>
                    <span className="text-[9px] text-gray-400 mt-0.5 block">전화/카톡 즉시 연결 연동</span>
                  </div>
                  <div className="bg-emerald-50/20 border border-emerald-100 p-2.5 rounded-xl text-center">
                    <span className="text-[11px] font-semibold text-emerald-800 block">안심 보증 제도 🛡️</span>
                    <span className="text-[9px] text-gray-400 mt-0.5 block">A/S 100% 보장 배너 노출</span>
                  </div>
                </div>

                {/* Conversion growth indicator */}
                <div className="bg-emerald-950 text-emerald-100 rounded-xl p-3.5 mt-3 text-center shadow-sm relative overflow-hidden">
                  <div className="absolute -right-4 -bottom-4 w-12 h-12 bg-emerald-800 rounded-full opacity-30" />
                  <span className="text-xs text-yellow-300 font-semibold block flex items-center justify-center gap-1">
                    <BadgeCheck className="w-4 h-4 text-yellow-300" />
                    온라인 신뢰 지수 230% 급상승!
                  </span>
                  <p className="text-xs text-emerald-100 font-semibold mt-1 leading-normal">
                    "가게의 ‘이쁜 사무실’이 생기니 이탈하던 9명 중 상당수가 단골 고객이 됩니다!"
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-5 text-center px-4">
        <p className="text-xs text-gray-700 font-semibold leading-relaxed">
          블로그가 브랜드를 알리는 <span className="font-bold text-emerald-700 bg-emerald-50 px-1 py-0.5 rounded">‘홍보전단’</span>이라면, 
          홈페이지는 방문한 고객의 이탈을 막고 직접 예약을 맺는 <span className="font-bold text-emerald-700 bg-emerald-50 px-1 py-0.5 rounded">‘공식 지점’</span>입니다.
        </p>
      </div>
    </div>
  );
}
