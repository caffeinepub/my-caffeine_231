import { ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const reasons = [
  {
    num: "01",
    title: "연봉제 직원",
    subtitle: "수수료 없이 가장 저렴한 렌트료",
    desc: "JH Auto Solution의 모든 담당자는 연봉제로 운영됩니다. 수수료 없이 오직 고객님을 위한 최저가 렌트료를 제공합니다.",
    icon: "💰",
  },
  {
    num: "02",
    title: "재고 대량 보유",
    subtitle: "원하는 차량 빠른 출고",
    desc: "다양한 제조사와 협력하여 대량의 재고를 보유하고 있습니다. 원하시는 차량을 빠른 시일 내에 출고 가능합니다.",
    icon: "🚗",
  },
  {
    num: "03",
    title: "높은 심사 승인율",
    subtitle: "신용등급 걱정 해결",
    desc: "20개 이상의 제휴 금융사와 협력하여 다양한 신용등급의 고객님도 심사 통과율을 높여드립니다.",
    icon: "✅",
  },
  {
    num: "04",
    title: "최고의 사후관리",
    subtitle: "계약부터 사후관리까지",
    desc: "계약 후에도 차량 관련 문의, 보험 처리, 계약 변경 등 모든 사항을 전담 담당자가 도와드립니다.",
    icon: "🛡️",
  },
  {
    num: "05",
    title: "전문 교육 담당자",
    subtitle: "전문 교육을 받은 담당자",
    desc: "체계적인 교육 과정을 이수한 전문 담당자들이 고객님의 상황에 맞는 최적의 상품을 안내해 드립니다.",
    icon: "🎓",
  },
  {
    num: "06",
    title: "24시간 응대",
    subtitle: "언제든지 문의 가능",
    desc: "주중·주말 구분 없이 24시간 카카오톡 채널을 통해 빠른 상담을 받으실 수 있습니다.",
    icon: "📞",
  },
];

const VISIBLE = 3;
const DOTS = Array.from({ length: reasons.length - VISIBLE + 1 }, (_, i) => ({
  idx: i,
  key: `dot-pos-${i}`,
}));

export function ReasonsSection() {
  const [start, setStart] = useState(0);

  const prev = () => setStart((s) => Math.max(0, s - 1));
  const next = () => setStart((s) => Math.min(reasons.length - VISIBLE, s + 1));

  const visible = reasons.slice(start, start + VISIBLE);

  return (
    <section className="py-20 bg-gray-50" id="reasons">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-gold font-medium text-sm tracking-widest uppercase mb-3">
            Why JH Auto
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-navy">
            JH Auto Solution에서
            <br />
            계약해야 하는 이유
          </h2>
        </motion.div>

        {/* Desktop: 3-card slider */}
        <div className="hidden md:block relative">
          <div className="grid grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {visible.map((r) => (
                <motion.div
                  key={r.num}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.35 }}
                  className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100 hover:shadow-md hover:border-gold/30 transition-all"
                >
                  <div className="flex items-start justify-between mb-4">
                    <span className="font-display text-5xl font-bold text-gray-100 leading-none select-none">
                      {r.num}
                    </span>
                    <span className="text-3xl">{r.icon}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-navy mb-1">
                    {r.title}
                  </h3>
                  <p className="text-gold text-sm font-medium mb-3">
                    {r.subtitle}
                  </p>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {r.desc}
                  </p>
                  <div className="mt-5 flex items-center gap-2">
                    <img
                      src="/assets/generated/logo.dim_300x80.png"
                      alt="JH Auto Solution"
                      className="h-5 w-auto object-contain opacity-40"
                    />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Navigation buttons */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              type="button"
              onClick={prev}
              disabled={start === 0}
              className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:border-gold hover:text-gold disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex items-center gap-1">
              {DOTS.map((dot) => (
                <button
                  type="button"
                  key={dot.key}
                  onClick={() => setStart(dot.idx)}
                  className={`rounded-full transition-all ${
                    dot.idx === start
                      ? "w-6 h-2 bg-gold"
                      : "w-2 h-2 bg-gray-300"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={next}
              disabled={start >= reasons.length - VISIBLE}
              className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:border-gold hover:text-gold disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Mobile: vertical list */}
        <div className="md:hidden grid grid-cols-1 gap-5">
          {reasons.map((r) => (
            <div
              key={r.num}
              className="bg-white rounded-xl p-5 shadow-sm border border-gray-100"
            >
              <div className="flex items-center gap-4">
                <span className="text-2xl">{r.icon}</span>
                <div>
                  <span className="text-gold text-xs font-bold">
                    Reason {r.num}
                  </span>
                  <h3 className="font-display text-lg font-bold text-navy">
                    {r.title}
                  </h3>
                  <p className="text-gray-500 text-xs mt-1">{r.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
