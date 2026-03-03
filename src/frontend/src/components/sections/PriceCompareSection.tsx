import { motion } from "motion/react";

const cases = [
  {
    id: "A",
    label: "사례 A",
    price: "397,156",
    image: "/assets/generated/car-red.dim_300x180.png",
    highlight: true,
    tag: "BEST",
    desc: "0% 수수료 견적",
  },
  {
    id: "B",
    label: "사례 B",
    price: "465,315",
    image: "/assets/generated/car-gray.dim_300x180.png",
    highlight: false,
    tag: null,
    desc: "일반 영업 견적",
  },
  {
    id: "C",
    label: "사례 C",
    price: "494,123",
    image: "/assets/generated/car-gray.dim_300x180.png",
    highlight: false,
    tag: null,
    desc: "일반 영업 견적",
  },
  {
    id: "D",
    label: "사례 D",
    price: "501,454",
    image: "/assets/generated/car-gray.dim_300x180.png",
    highlight: false,
    tag: null,
    desc: "일반 영업 견적",
  },
];

export function PriceCompareSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-gold font-medium text-sm tracking-widest uppercase mb-3">
            Price Comparison
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-navy leading-tight">
            같은 차 같은 조건!
            <br />
            어떤게 맞는건지 알고 있으실까요?
          </h2>
          <p className="text-gray-500 mt-4 text-base">
            동일한 차량, 동일한 조건으로 견적을 받았을 때의 실제 금액
            비교입니다.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cases.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className={`relative rounded-xl overflow-hidden shadow-sm transition-all hover:-translate-y-1 hover:shadow-md ${
                item.highlight
                  ? "bg-navy border-2 border-gold shadow-gold"
                  : "bg-white border border-gray-200"
              }`}
            >
              {item.tag && (
                <div className="absolute top-3 right-3 bg-gold text-navy text-xs font-bold px-2 py-1 rounded">
                  {item.tag}
                </div>
              )}

              <div
                className={`p-2 ${item.highlight ? "bg-navy/50" : "bg-gray-50"}`}
              >
                <img
                  src={item.image}
                  alt={item.label}
                  className="w-full h-36 object-contain"
                />
              </div>

              <div className="p-5">
                <div
                  className={`text-xs font-semibold mb-1 ${item.highlight ? "text-gold/70" : "text-gray-400"}`}
                >
                  {item.label}
                </div>
                <div
                  className={`text-xs mb-3 ${item.highlight ? "text-white/60" : "text-gray-400"}`}
                >
                  {item.desc}
                </div>
                <div className="flex items-baseline gap-1">
                  <span
                    className={`font-display text-2xl font-bold ${item.highlight ? "text-gold" : "text-gray-700"}`}
                  >
                    {item.price}
                  </span>
                  <span
                    className={`text-xs ${item.highlight ? "text-white/60" : "text-gray-400"}`}
                  >
                    원/월
                  </span>
                </div>
                {item.highlight && (
                  <div className="mt-3 text-xs text-gold/80 font-medium flex items-center gap-1">
                    <span>✓</span> JH Auto Solution 최저가
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <a
            href="#quote-form"
            className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-navy font-bold px-8 py-4 rounded text-base transition-all hover:shadow-gold"
          >
            나도 사례 A처럼 견적 받기 →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
