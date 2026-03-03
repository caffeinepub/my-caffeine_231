import { CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

const contractDetails = [
  { label: "차량가격", value: "35,230,000원" },
  { label: "이용기간", value: "48개월" },
  { label: "초기비용", value: "0원" },
  { label: "연간주행거리", value: "20,000km" },
  { label: "보험연령", value: "26세 이상" },
];

export function ContractCompareSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-gold font-medium text-sm tracking-widest uppercase mb-3">
            Contract Comparison
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-navy leading-tight">
            영업사원이 원하는 계약이 아닌
            <br />
            고객님이 원하는 계약을 하실 수 있습니다
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* 0% 수수료 견적서 */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative rounded-2xl bg-navy border-2 border-gold shadow-gold overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-gold-dark via-gold to-gold-light" />
            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <span className="inline-block bg-gold/20 text-gold text-xs font-bold px-3 py-1 rounded-full mb-3">
                    JH Auto Solution
                  </span>
                  <h3 className="font-display text-xl font-bold text-white">
                    0% 수수료 견적서
                  </h3>
                </div>
                <div className="bg-gold/10 rounded-full p-2">
                  <CheckCircle2 className="text-gold" size={24} />
                </div>
              </div>

              <div className="space-y-3 mb-6">
                {contractDetails.map((d) => (
                  <div
                    key={d.label}
                    className="flex justify-between items-center"
                  >
                    <span className="text-white/60 text-sm">{d.label}</span>
                    <span className="text-white font-medium text-sm">
                      {d.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/20 pt-5">
                <div className="flex items-baseline justify-between">
                  <span className="text-white/70 text-sm">월 납입금</span>
                  <div className="text-right">
                    <span className="font-display text-3xl font-bold text-gold">
                      397,156
                    </span>
                    <span className="text-gold/70 text-sm ml-1">원/월</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* 12% 수수료 견적서 */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="rounded-2xl bg-gray-50 border border-gray-200"
          >
            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <span className="inline-block bg-gray-200 text-gray-500 text-xs font-bold px-3 py-1 rounded-full mb-3">
                    일반 영업사원
                  </span>
                  <h3 className="font-display text-xl font-bold text-gray-700">
                    12% 수수료 견적서
                  </h3>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                {contractDetails.map((d) => (
                  <div
                    key={d.label}
                    className="flex justify-between items-center"
                  >
                    <span className="text-gray-400 text-sm">{d.label}</span>
                    <span className="text-gray-600 font-medium text-sm">
                      {d.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-200 pt-5">
                <div className="flex items-baseline justify-between">
                  <span className="text-gray-400 text-sm">월 납입금</span>
                  <div className="text-right">
                    <span className="font-display text-3xl font-bold text-gray-600">
                      501,454
                    </span>
                    <span className="text-gray-400 text-sm ml-1">원/월</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Savings highlight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-navy to-navy-dark rounded-2xl p-8 text-center"
        >
          <p className="text-white/70 text-sm mb-3">
            JH Auto Solution을 선택하면
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-10">
            <div>
              <div className="font-display text-4xl font-bold text-gold">
                한달 104,298원
              </div>
              <div className="text-white/60 text-sm mt-1">매달 절감</div>
            </div>
            <div className="text-gold/40 font-bold text-2xl hidden sm:block">
              /
            </div>
            <div>
              <div className="font-display text-4xl font-bold text-gold">
                총 5,006,304원
              </div>
              <div className="text-white/60 text-sm mt-1">
                48개월 기준 총 절감
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <div className="bg-blue-50 rounded-xl p-5 border border-blue-100">
            <p className="text-navy font-medium text-sm leading-relaxed">
              <span className="font-bold text-gold">JH Auto Solution</span>은
              연봉제 직원으로 구성되어 있어 고객님에게 수수료를 받지 않습니다.
              따라서 가장 저렴한 렌트료를 제공할 수 있습니다.
            </p>
          </div>
          <div className="bg-orange-50 rounded-xl p-5 border border-orange-100">
            <p className="text-gray-600 text-sm leading-relaxed">
              수수료를 받는 일반 영업 직원의 경우, 같은 조건이라도 수수료에 따라
              고객 납입금이 크게 달라질 수 있습니다.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
