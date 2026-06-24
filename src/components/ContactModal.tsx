/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Phone, MessageCircle, ArrowRight, X, Sparkles, Send, Check, Heart, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ContactModalProps {
  type: 'phone' | 'kakao' | 'portfolio' | null;
  onClose: () => void;
}

export default function ContactModal({ type, onClose }: ContactModalProps) {
  // Phone form state
  const [phoneNumber, setPhoneNumber] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [cleaningCategory, setCleaningCategory] = useState('입주청소');
  const [isPhoneSubmitted, setIsPhoneSubmitted] = useState(false);
  const [callbackTime, setCallbackTime] = useState('즉시 가급적 빨리');

  // Interactive Kakao chat state
  const [messages, setMessages] = useState<Array<{ id: number; sender: 'mascot' | 'client'; text: string; time: string }>>([
    {
      id: 1,
      sender: 'mascot',
      text: '안녕하세요! 우리동네 청소브랜드를 전국 1등으로 키워드리는 🏡반짝웹 스튜디오 팀장입니다! 🧹✨',
      time: '오후 8:57'
    },
    {
      id: 2,
      sender: 'mascot',
      text: '블로그로 고생하며 모은 손님들을 놓치지 않도록, 믿음직하고 이쁜 대표홈페이지를 지어드릴게요. 편안하게 무엇이든 구체적으로 물어보세요! 🙂',
      time: '오후 8:58'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  if (!type) return null;

  // Handle phone call request
  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneNumber || !ownerName) return;
    setIsPhoneSubmitted(true);
    // Simulate callback reservation logging in localStorage if desired
    const leads = JSON.parse(localStorage.getItem('cleaning_leads') || '[]');
    leads.push({ ownerName, phoneNumber, cleaningCategory, callbackTime, date: new Date().toLocaleString() });
    localStorage.setItem('cleaning_leads', JSON.stringify(leads));
  };

  // Handle Kakao simulated message send
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userText = inputValue;
    const nowTime = new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' });

    setMessages(prev => [...prev, {
      id: prev.length + 1,
      sender: 'client',
      text: userText,
      time: nowTime
    }]);
    setInputValue('');
    setIsTyping(true);

    // Dynamic responses based on keywords
    setTimeout(() => {
      let reply = '아하, 그렇군요! 청소업체는 특히 믿을 만한 전후 사진과 정액 요금표가 핵심입니다. 저희가 제작하는 템플릿은 예약 전환을 극대화하는 안심보증서 마크와 신뢰 유도 장치들이 내장되어 있어 손님들이 무척 좋아하세요! 혹시 생각하시는 예산대가 있으신가요?';
      
      const lowerText = userText.toLowerCase();
      if (lowerText.includes('가격') || lowerText.includes('비용') || lowerText.includes('얼마')) {
        reply = '비용이 가장 궁금하시죠! 저희는 불필요한 거품을 쏙 빼고, 기본형 40만원선부터 맞춤제작까지 사장님 상황에 맞게 유연하게 지어드려요. 구경만 하셔도 무료 포트폴리오를 제공하니 편하게 연락주세요! 💛';
      } else if (lowerText.includes('기간') || lowerText.includes('언제') || lowerText.includes('며칠')) {
        reply = '보통 기획안 접수 후 평균 3일에서 길어야 일주일 내로 즉시 사용 가능한 홈페이지가 완성됩니다! 당장 다음 주 블로그 말고 우리만의 명품 홈페이지에서 원클릭 예약을 받아보세요!';
      } else if (lowerText.includes('블로그') || lowerText.includes('cafe') || lowerText.includes('카페') || lowerText.includes('네이버')) {
        reply = '블로그만으로는 신뢰를 주기 어렵습니다. 전용 홈페이지가 있으면 안심보증서, 책임 마크 등으로 신뢰 장치들을 한 곳에 담아 이탈 없는 확실한 상담 예약을 유도합니다. 블로그 링크도 연결 가능해요!';
      } else if (lowerText.includes('포트폴리오') || lowerText.includes('샘플') || lowerText.includes('구경')) {
        reply = '포트폴리오는 바로 위 탭이나 "포트폴리오 안내"에서 바로 확인하실 수 있습니다! 또한 viewppom.com에 접속하시면 실제 대박 매출을 내고 있는 다른 청소 사장님들의 사례가 가득하답니다!';
      }

      setMessages(prev => [...prev, {
        id: prev.length + 1,
        sender: 'mascot',
        text: reply,
        time: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })
      }]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/25 backdrop-blur-sm p-0 sm:p-4" id="consultation-modal">
      {/* Background click close */}
      <div className="absolute inset-0" onClick={onClose} />
 
      {/* Modal Card */}
      <div className="relative bg-white w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh] sm:max-h-[85vh] z-10 border border-gray-100">
        
        {/* Header Block */}
        <div className="bg-gradient-to-r from-emerald-500 via-emerald-600 to-teal-600 px-5 py-4 pb-5 text-white relative">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-emerald-100 hover:text-white bg-black/10 hover:bg-black/20 p-1.5 rounded-full transition-colors cursor-pointer"
            aria-label="Close"
            id="close-modal-button"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-2 mb-1.5">
            <span className="bg-yellow-300 text-teal-950 text-[10px] font-extrabold px-2 py-0.5 rounded-full">
              {type === 'phone' ? '전화 상담 신청' : type === 'kakao' ? '실시간 카톡 상담' : '포트폴리오 안내'}
            </span>
            <div className="flex gap-1 animate-pulse">
              <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
            </div>
          </div>
          
          <h2 className="text-xl font-display text-white tracking-wide">
            {type === 'phone' && '3분 완성 친절한 무료 전화 분석 ☎️'}
            {type === 'kakao' && '사무실에 톡하듯 편하고 다정한 질문! 💬'}
            {type === 'portfolio' && '눈이 즐거워지는 청소 포트폴리오 💎'}
          </h2>
          <p className="text-xs text-emerald-100 mt-1">
            {type === 'phone' && '부담 갖지 마세요! 가벼운 안부 인사처럼 친근하게 상담해 드려요.'}
            {type === 'kakao' && '부재중 걱정 없는 인공지능 도우미와 실시간 맞춤 챗'}
            {type === 'portfolio' && 'ViewPpom 스튜디오가 엄선한 청소업계 대박 난 홈페이지 디자인들'}
          </p>

          {/* REQUIRED NOTICE BANNER */}
          <div className="mt-3 bg-teal-950/40 border border-emerald-400/30 rounded-xl px-3 py-2 text-center shadow-inner">
            <p className="text-xs sm:text-xs font-black text-yellow-300 tracking-tight leading-normal">
              ✨ 본 사이트는 반짝웹 스튜디오가 제공하는 청소업계 전용 '예약 집중형' 실제 작동 샘플 웹입니다.
            </p>
          </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 bg-gray-50/50 min-h-[300px]">
          
          {/* CASE 1: PHONE FORM */}
          {type === 'phone' && (
            <div className="space-y-4">
              {isPhoneSubmitted ? (
                <div className="text-center py-8 px-4 space-y-4">
                  <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-600 animate-bounce">
                    <Heart className="w-8 h-8 fill-emerald-600" />
                  </div>
                  <h3 className="font-display text-xl text-gray-900">
                    전화 신청이 완료되었어요! 사장님!
                  </h3>
                  <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-4 text-xs text-yellow-900 space-y-1">
                    <p className="font-semibold">📞 등록하신 연락처: {phoneNumber}</p>
                    <p className="text-gray-500">지정한 희망 시간: <span className="text-emerald-600 font-bold">{callbackTime}</span></p>
                    <p className="mt-2 text-gray-600 leading-relaxed">
                      "우리 사장님, 그동안 전단지 돌리고 블로그 쓰느라 고생 많으셨어요. 30분 내로 든든한 파트너가 되어 친절한 전화 한 통 드릴게요!"
                    </p>
                  </div>
                  <button
                    onClick={onClose}
                    className="w-full bg-emerald-600 text-white font-semibold py-3.5 rounded-2xl hover:bg-emerald-700 shadow-md transition-all cursor-pointer"
                    id="finish-phone-submit-button"
                  >
                    확인했어요
                  </button>
                </div>
              ) : (
                <form onSubmit={handlePhoneSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1.5 pl-1">
                      청소업체 브랜드명 또는 이름 👤
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="예) 반짝이 홈클린 김사장"
                      value={ownerName}
                      onChange={(e) => setOwnerName(e.target.value)}
                      className="w-full px-4 py-3 bg-white border border-gray-200 bg-white text-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 text-sm"
                      id="input-owner-name"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1.5 pl-1">
                      상담 연락처 📱
                    </label>
                    <input
                      required
                      type="tel"
                      placeholder="예) 010-1234-5678"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      className="w-full px-4 py-3 bg-white border border-gray-200 bg-white text-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 text-sm"
                      id="input-phone-number"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1.5 pl-1">
                      주력 청소 서비스 분야 🧹
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {['입주/이사청소', '오피스/지식센터', '병원/학원정청소', '특수/준공외백청소'].map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setCleaningCategory(cat)}
                          className={`py-2 px-3 text-xs font-medium rounded-xl border text-center transition-all cursor-pointer ${
                            cleaningCategory === cat
                              ? 'bg-emerald-50 border-emerald-500 text-emerald-700 font-semibold shadow-sm'
                              : 'bg-white border-gray-200 text-gray-500 hover:bg-gray-50'
                          }`}
                          id={`cat-${cat}`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1.5 pl-1">
                      언제 통화하면 좋으실까요? ⏰
                    </label>
                    <select
                      value={callbackTime}
                      onChange={(e) => setCallbackTime(e.target.value)}
                      className="w-full px-4 py-3 bg-white border border-gray-200 bg-white text-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/30 text-sm"
                      id="select-callback-time"
                    >
                      <option value="즉시 가급적 빨리">아무때나 괜찮아요 (즉시 30분내)</option>
                      <option value="점심 시간 전후">바쁘지 않은 오전/점심 시간대</option>
                      <option value="저녁 6시 이후">청소 마친 후 저녁 시간대</option>
                      <option value="내일 오전에 전화 희망">내일 복귀 후 여유롭게</option>
                    </select>
                  </div>

                  <p className="text-[10px] text-gray-400 leading-normal pl-1">
                    * 남겨주신 연락처는 맞춤형 무료 간이 진단 및 전화 안내용으로만 안전하게 사용되며, 상담 즉시 파기되는 1회성 모의 상담입니다. 안심하고 신청하세요!
                  </p>

                  <button
                    type="submit"
                    className="w-full bg-emerald-600 text-white font-bold py-3.5 rounded-2xl hover:bg-emerald-700 shadow-lg flex items-center justify-center gap-2 transition-all mt-6 cursor-pointer"
                    id="submit-phone-request-button"
                  >
                    <Phone className="w-4 h-4" />
                    무료 친절상담 신청하기
                  </button>
                </form>
              )}
            </div>
          )}

          {/* CASE 2: KAKAO MOCK CHAT */}
          {type === 'kakao' && (
            <div className="flex flex-col h-[350px]">
              {/* Chat Message Lists */}
              <div className="flex-1 overflow-y-auto space-y-3 pb-3 pr-1">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex items-end gap-1.5 ${msg.sender === 'client' ? 'justify-end' : 'justify-start'}`}
                  >
                    {msg.sender === 'mascot' && (
                      <div className="w-7 h-7 rounded-full bg-yellow-300 flex items-center justify-center text-[10px] font-bold text-gray-700 flex-shrink-0">
                        🧹
                      </div>
                    )}
                    
                    <div className={`max-w-[78%] p-3 rounded-2xl text-xs leading-relaxed shadow-sm ${
                      msg.sender === 'client'
                        ? 'bg-yellow-300 text-slate-900 rounded-tr-none'
                        : 'bg-white text-gray-800 border border-gray-100 rounded-tl-none'
                    }`}>
                      {msg.text}
                    </div>

                    <span className="text-[9px] text-gray-400 font-mono flex-shrink-0">
                      {msg.time}
                    </span>
                  </div>
                ))}

                {isTyping && (
                  <div className="flex items-center gap-1.5 pl-1">
                    <div className="w-7 h-7 rounded-full bg-yellow-300 flex items-center justify-center text-[10px] flex-shrink-0">
                      🧹
                    </div>
                    <div className="bg-white border border-gray-100 p-2.5 rounded-2xl rounded-tl-none shadow-sm flex gap-1">
                      <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" />
                      <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                      <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                    </div>
                  </div>
                )}
                
                <div ref={chatEndRef} />
              </div>

              {/* Keyword Hints tag helper */}
              <div className="flex flex-wrap gap-1.5 py-2 mr-1">
                {['제작 비용', '제작 기간', '블로그가 있는데?', '포트폴리오 추천'].map((kw) => (
                  <button
                    key={kw}
                    onClick={() => {
                      setInputValue(kw);
                    }}
                    className="text-[10px] bg-yellow-100 hover:bg-yellow-200 text-yellow-800 px-2 py-1 rounded-full border border-yellow-200 pointer cursor-pointer"
                    id={`hint-kw-${kw}`}
                  >
                    💡 "{kw}"
                  </button>
                ))}
              </div>

              {/* Chat Input form */}
              <form onSubmit={handleSendMessage} className="flex gap-1.5 mt-1">
                <input
                  type="text"
                  placeholder="반짝웹 팀장에게 물어보기..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  className="flex-1 bg-white border border-gray-200 text-gray-800 text-xs rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-yellow-400"
                  id="kakao-chat-input"
                />
                <button
                  type="submit"
                  className="bg-yellow-400 text-teal-950 font-semibold px-4 py-2 text-xs rounded-xl shadow hover:bg-yellow-500 flex items-center gap-1.5 cursor-pointer"
                  id="send-kakao-chat-button"
                >
                  <Send className="w-3.5 h-3.5" />
                  전송
                </button>
              </form>
            </div>
          )}

          {/* CASE 3: PORTFOLIO LISTS / VIEWPPOm */}
          {type === 'portfolio' && (
            <div className="space-y-4">
              <div className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-4 text-center">
                <span className="text-emerald-700 text-xs font-bold block">
                  🎨 100% 모바일 퍼스트 맞춤 제작 
                </span>
                <p className="text-xs text-gray-500 mt-1 leading-normal">
                  청소 고객의 95%는 스마트폰으로 업체를 결정합니다. 당사가 구축한 디자인은 0.1초 만에 로딩되며 모바일 가독성이 월등히 뛰어납니다.
                </p>
              </div>

              <div className="space-y-3">
                {/* Portfolio Item 1 */}
                <div className="bg-white border border-gray-100 rounded-xl p-3 flex gap-3 shadow-sm hover:border-emerald-100 transition-colors">
                  <div className="w-20 h-20 rounded-lg bg-emerald-100 flex-shrink-0 flex items-center justify-center text-3xl select-none">
                    🧼
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-gray-800">1. 프리미엄 입주 홈케어 "클린 하우스"</h4>
                      <p className="text-[11px] text-gray-400 mt-0.5">실명 보증제 + 3초 견적 계산 탑재</p>
                    </div>
                    <span className="text-[10px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full inline-block self-start font-semibold">
                      전환율 8.5% 달성 🚀
                    </span>
                  </div>
                </div>

                {/* Portfolio Item 2 */}
                <div className="bg-white border border-gray-100 rounded-xl p-3 flex gap-3 shadow-sm hover:border-emerald-100 transition-colors">
                  <div className="w-20 h-20 rounded-lg bg-yellow-100 flex-shrink-0 flex items-center justify-center text-3xl select-none">
                    🏢
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-gray-800">2. 오피스/학원 전문 "탑클린 익스프레스"</h4>
                      <p className="text-[11px] text-gray-400 mt-0.5">정기 구독 결제 모델 + 비대면 견적 접수</p>
                    </div>
                    <span className="text-[10px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full inline-block self-start font-semibold">
                      문의 수 4.5배 폭발적 증가 📈
                    </span>
                  </div>
                </div>

                {/* Portfolio Item 3 */}
                <div className="bg-white border border-gray-100 rounded-xl p-3 flex gap-3 shadow-sm hover:border-emerald-100 transition-colors">
                  <div className="w-20 h-20 rounded-lg bg-blue-50 flex-shrink-0 flex items-center justify-center text-3xl select-none">
                    ✨
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-gray-800">3. 상가/준공 특수클린 "스파클링 스페이스"</h4>
                      <p className="text-[11px] text-gray-400 mt-0.5">비포-애프터 풀 스크린 슬라이더 특화</p>
                    </div>
                    <span className="text-[10px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full inline-block self-start font-semibold">
                      대형 계약 집중 성사 🤝
                    </span>
                  </div>
                </div>
              </div>

              {/* ViewPpom Link Box */}
              <div className="bg-[#fef08a]/20 border border-yellow-200 rounded-2xl p-4 text-center mt-5">
                <span className="bg-yellow-300 text-teal-900 text-[10px] font-bold px-2 py-0.5 rounded-full">
                  초강력 추천 명소 🌟
                </span>
                <h4 className="text-sm font-bold text-gray-800 mt-1.5">
                  ViewPpom Studio 정식 포트폴리오
                </h4>
                <p className="text-xs text-gray-500 mt-1 leading-normal pl-1">
                  모방할 수 없는 디테일! 수많은 청소 사장님들이 감탄하고 분석해가신 대박 템플릿 실적들을 한 곳에서 온전히 구경해보세요.
                </p>
                <a
                  href="https://viewppom.com"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1 bg-teal-900 text-white font-semibold text-xs py-2 px-4 rounded-xl mt-3.5 hover:bg-teal-950 transition-all shadow-sm"
                  id="viewppom-portfolio-link"
                >
                  기금만 해도 돈 버는 포트폴리오 구경하기
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="border-t border-gray-100 bg-gray-50 px-5 py-3.5 flex justify-between items-center text-[11px] text-gray-400 select-none">
          <span className="flex items-center gap-1 font-semibold text-emerald-600">
            <Check className="w-3.5 h-3.5" />
            친절상담 보증제
          </span>
          <span>© CleanWeb Studio</span>
        </div>

      </div>
    </div>
  );
}
