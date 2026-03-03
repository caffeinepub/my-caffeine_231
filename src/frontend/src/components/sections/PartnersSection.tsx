import { motion } from "motion/react";

const partners = [
  "삼성카드",
  "신한카드",
  "KB캐피탈",
  "하나캐피탈",
  "롯데렌터카",
  "롯데캐피탈",
  "롯데오토리스",
  "메리츠캐피탈",
  "현대캐피탈",
  "KDB산은캐피탈",
  "JB우리캐피탈",
  "BNK캐피탈",
  "농협캐피탈",
  "우리카드",
  "SK렌터카",
  "아마존카",
  "ORIX",
  "M캐피탈",
  "CNH프리미어렌탈",
  "효성캐피탈",
];

// Duplicate for seamless infinite scroll - each item tagged as original (a) or copy (b)
const doubled = [
  ...partners.map((p) => ({ name: p, id: `a-${p}` })),
  ...partners.map((p) => ({ name: p, id: `b-${p}` })),
];

export function PartnersSection() {
  return (
    <section className="py-16 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-gold font-medium text-sm tracking-widest uppercase mb-3">
            Partners
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy">
            제휴사{" "}
            <span className="text-gray-400 font-normal text-lg">
              (렌트&리스사)
            </span>
          </h2>
        </motion.div>
      </div>

      {/* Infinite scroll strip */}
      <div className="overflow-hidden">
        <div className="flex animate-scroll-left gap-0 w-max">
          {doubled.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-center px-8 py-3 border-r border-gray-100 last:border-0 whitespace-nowrap"
            >
              <span className="font-medium text-gray-600 hover:text-navy transition-colors text-sm">
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="flex flex-wrap justify-center gap-2">
          {partners.map((name) => (
            <span
              key={name}
              className="bg-gray-50 border border-gray-200 text-gray-600 text-xs px-3 py-1.5 rounded-full hover:border-gold/50 hover:text-navy transition-colors"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
