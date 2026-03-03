import { motion } from "motion/react";

interface HeroSectionProps {
  onOpenQuoteModal?: () => void;
}

export function HeroSection({ onOpenQuoteModal }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-navy-dark">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy-dark via-navy to-[#0d1f40]" />

      {/* Decorative elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-64 h-64 bg-blue-900/20 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center md:text-left"
          >
            {/* Laurel decoration */}
            <div className="flex items-center justify-center md:justify-start gap-3 mb-6">
              <div className="flex items-center gap-1">
                <span className="text-gold text-2xl">🌿</span>
                <span className="text-gold/60 text-xs font-medium tracking-[0.3em] uppercase">
                  Premium Service
                </span>
                <span className="text-gold text-2xl scale-x-[-1] inline-block">
                  🌿
                </span>
              </div>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
              고객님을 위한
              <br />
              <span className="text-gold">맞춤형 비밀 견적</span>
            </h1>

            <p className="text-white/70 text-lg leading-relaxed mb-3">
              수수료 0%로 가장 저렴한 신차 장기렌트/리스를
            </p>
            <p className="text-white/70 text-lg leading-relaxed mb-8">
              지금 바로 확인하세요.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap justify-center md:justify-start gap-6 mb-10">
              <div className="text-center">
                <div className="text-gold font-display text-3xl font-bold">
                  0%
                </div>
                <div className="text-white/60 text-xs mt-1">수수료</div>
              </div>
              <div className="w-px bg-white/20 hidden sm:block" />
              <div className="text-center">
                <div className="text-gold font-display text-3xl font-bold">
                  24h
                </div>
                <div className="text-white/60 text-xs mt-1">응대</div>
              </div>
              <div className="w-px bg-white/20 hidden sm:block" />
              <div className="text-center">
                <div className="text-gold font-display text-3xl font-bold">
                  20+
                </div>
                <div className="text-white/60 text-xs mt-1">제휴사</div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <button
                type="button"
                onClick={onOpenQuoteModal}
                className="bg-gold hover:bg-gold-light text-navy font-bold px-8 py-4 rounded text-base transition-all hover:shadow-gold inline-flex items-center justify-center gap-2"
                data-ocid="hero.cta_button"
              >
                <span>🚗</span>
                <span>비밀 견적 받기</span>
              </button>
              <a
                href="#contact"
                className="border border-white/30 hover:border-gold text-white hover:text-gold px-8 py-4 rounded text-base transition-all inline-flex items-center justify-center"
              >
                상담 문의하기
              </a>
            </div>
          </motion.div>

          {/* Right: phone mockup */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex justify-center md:justify-end"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gold/20 blur-3xl rounded-full scale-75" />
              <img
                src="/assets/generated/hero-phone.dim_400x500.png"
                alt="견적 앱 화면"
                className="relative z-10 w-[280px] sm:w-[320px] md:w-[380px] object-contain drop-shadow-2xl"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 60"
          preserveAspectRatio="none"
          className="w-full h-12 fill-white"
          aria-hidden="true"
          role="presentation"
        >
          <title>wave decoration</title>
          <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" />
        </svg>
      </div>
    </section>
  );
}
