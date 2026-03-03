export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-dark border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Logo & company info */}
          <div>
            <img
              src="/assets/generated/logo.dim_300x80.png"
              alt="JH Auto Solution"
              className="h-10 w-auto object-contain mb-4"
            />
            <div className="space-y-1.5 text-white/50 text-sm">
              <p>
                <span className="text-white/30">상호</span>{" "}
                <span>주식회사 주합</span>
              </p>
              <p>
                <span className="text-white/30">사업자 등록번호</span>{" "}
                <span>596-81-03695</span>
              </p>
              <p>
                <span className="text-white/30">주소</span>{" "}
                <span>
                  인천광역시 부평구 주부토로 236, 디동 11층 (인천테크노밸리
                  U1센터)
                </span>
              </p>
              <p>
                <span className="text-white/30">대표번호</span>{" "}
                <a
                  href="tel:15669601"
                  className="hover:text-gold transition-colors"
                >
                  1566-9601
                </a>
              </p>
              <p>
                <span className="text-white/30">대표자</span>{" "}
                <span>채수혁</span>
              </p>
            </div>
          </div>

          {/* Quick links */}
          <div className="flex flex-col justify-start gap-3">
            <h4 className="text-white/40 text-xs font-medium uppercase tracking-wider mb-2">
              바로가기
            </h4>
            <a
              href="#quote-form"
              className="text-white/60 hover:text-gold text-sm transition-colors w-fit"
            >
              무료 견적 신청
            </a>
            <a
              href="#contact"
              className="text-white/60 hover:text-gold text-sm transition-colors w-fit"
            >
              상담 문의
            </a>
            <a
              href="#reasons"
              className="text-white/60 hover:text-gold text-sm transition-colors w-fit"
            >
              JH 선택 이유
            </a>
            <a
              href="http://pf.kakao.com/_xhSIFG/chat"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-gold text-sm transition-colors w-fit"
            >
              카카오톡 상담
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-white/30 text-xs">
            <button
              type="button"
              className="hover:text-white/60 transition-colors"
            >
              개인정보 수집 및 이용 동의
            </button>
            <span>|</span>
            <button
              type="button"
              className="hover:text-white/60 transition-colors"
            >
              이용약관
            </button>
          </div>
          <div className="text-white/30 text-xs text-center">
            <p>© {year} JH Auto Solution. All rights reserved.</p>
            <p className="mt-1">
              Built with ❤️ using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                  typeof window !== "undefined" ? window.location.hostname : "",
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold/60 transition-colors underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
