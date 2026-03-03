import { RentType } from "@/backend.d";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { useSubmitQuoteRequest } from "@/hooks/useQueries";
import { CheckCircle2, Loader2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { PrivacyModal } from "./PrivacyModal";

type Step = 1 | 2 | 3 | 4 | "done";

const STEPS = [1, 2, 3, 4] as const;

interface QuoteFormSectionProps {
  isOpen: boolean;
  onClose: () => void;
}

export function QuoteFormSection({ isOpen, onClose }: QuoteFormSectionProps) {
  const [step, setStep] = useState<Step>(1);
  const [rentType, setRentType] = useState<RentType | null>(null);
  const [carName, setCarName] = useState("");
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [privacy1, setPrivacy1] = useState(false);
  const [privacy2, setPrivacy2] = useState(false);
  const [privacy3, setPrivacy3] = useState(false);
  const [privacyModal, setPrivacyModal] = useState<1 | 2 | 3 | null>(null);

  const { mutateAsync, isPending } = useSubmitQuoteRequest();

  const reset = () => {
    setStep(1);
    setRentType(null);
    setCarName("");
    setPhone("");
    setName("");
    setPrivacy1(false);
    setPrivacy2(false);
    setPrivacy3(false);
  };

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Reset form when modal closes
  useEffect(() => {
    if (!isOpen) {
      setStep(1);
      setRentType(null);
      setCarName("");
      setPhone("");
      setName("");
      setPrivacy1(false);
      setPrivacy2(false);
      setPrivacy3(false);
    }
  }, [isOpen]);

  const handleSubmit = async () => {
    if (!rentType || !carName || !phone || !name) return;
    if (!privacy1 || !privacy2) return;
    try {
      await mutateAsync({ name, phone, carName, rentType });
      setStep("done");
    } catch (e) {
      console.error(e);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-navy-dark overflow-y-auto"
      data-ocid="quote_form.modal"
    >
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-60 h-60 bg-blue-900/10 rounded-full blur-3xl pointer-events-none" />

      {/* Close button — fixed top-right */}
      <button
        type="button"
        onClick={onClose}
        className="fixed top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white/70 hover:text-white flex items-center justify-center transition-all"
        data-ocid="quote_form.close_button"
        aria-label="닫기"
      >
        <X size={20} />
      </button>

      {/* Full-screen centered content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 sm:px-8 py-16">
        <div className="w-full max-w-2xl">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <img
              src="/assets/generated/logo.dim_300x80.png"
              alt="JH Auto Solution"
              className="h-12 w-auto object-contain"
            />
          </div>

          {/* Step indicator */}
          <div className="flex items-center justify-center gap-2 mb-10">
            {STEPS.map((s) => {
              const isActive = s === step;
              const isDone =
                step === "done" || (typeof step === "number" && s < step);
              return (
                <div key={s} className="flex items-center gap-2">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                      isDone
                        ? "bg-gold text-navy"
                        : isActive
                          ? "bg-gold text-navy scale-110"
                          : "bg-white/10 text-white/40"
                    }`}
                  >
                    {isDone && step !== s ? "✓" : s}
                  </div>
                  {s < 4 && (
                    <div
                      className={`w-8 h-0.5 rounded ${
                        isDone ? "bg-gold" : "bg-white/10"
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>

          {/* Form card */}
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-7 sm:p-10">
            <AnimatePresence mode="wait">
              {/* STEP 1 */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-white/50 text-sm mb-2">STEP 01</p>
                  <h3 className="font-display text-2xl font-bold text-white mb-8">
                    어떤 비밀견적을 받으실 건가요?
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => {
                        setRentType(RentType.longTermRental);
                        setStep(2);
                      }}
                      className={`p-6 rounded-xl border-2 transition-all text-center group ${
                        rentType === RentType.longTermRental
                          ? "border-gold bg-gold/10"
                          : "border-white/20 hover:border-gold/50 bg-white/5"
                      }`}
                      data-ocid="quote_form.rent_type_button.1"
                    >
                      <div className="text-3xl mb-3">🚗</div>
                      <div className="text-white font-bold text-lg">
                        장기렌트
                      </div>
                      <div className="text-white/50 text-xs mt-1">
                        월 납입금 방식
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setRentType(RentType.lease);
                        setStep(2);
                      }}
                      className={`p-6 rounded-xl border-2 transition-all text-center group ${
                        rentType === RentType.lease
                          ? "border-gold bg-gold/10"
                          : "border-white/20 hover:border-gold/50 bg-white/5"
                      }`}
                      data-ocid="quote_form.rent_type_button.2"
                    >
                      <div className="text-3xl mb-3">📋</div>
                      <div className="text-white font-bold text-lg">리스</div>
                      <div className="text-white/50 text-xs mt-1">
                        리스 계약 방식
                      </div>
                    </button>
                  </div>
                </motion.div>
              )}

              {/* STEP 2 */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-white/50 text-sm mb-2">STEP 02</p>
                  <h3 className="font-display text-2xl font-bold text-white mb-8">
                    원하시는 차량을 입력해주세요.
                  </h3>
                  <div className="flex gap-3">
                    <Input
                      value={carName}
                      onChange={(e) => setCarName(e.target.value)}
                      placeholder="예: 현대 아반떼, 기아 K5"
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/30 focus:border-gold h-12"
                      data-ocid="quote_form.car_input"
                      onKeyDown={(e) =>
                        e.key === "Enter" && carName.trim() && setStep(3)
                      }
                    />
                    <button
                      type="button"
                      onClick={() => carName.trim() && setStep(3)}
                      disabled={!carName.trim()}
                      className="bg-gold hover:bg-gold-light disabled:opacity-40 text-navy font-bold px-6 py-3 rounded-lg whitespace-nowrap transition-colors text-sm"
                      data-ocid="quote_form.car_submit_button"
                    >
                      확인
                    </button>
                  </div>
                </motion.div>
              )}

              {/* STEP 3 */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-white/50 text-sm mb-2">STEP 03</p>
                  <h3 className="font-display text-2xl font-bold text-white mb-8">
                    견적서를 받으실 핸드폰 번호를 입력해주세요.
                  </h3>
                  <div className="flex gap-3">
                    <Input
                      value={phone}
                      onChange={(e) =>
                        setPhone(e.target.value.replace(/\D/g, ""))
                      }
                      placeholder="010-0000-0000"
                      type="tel"
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/30 focus:border-gold h-12"
                      data-ocid="quote_form.phone_input"
                      onKeyDown={(e) =>
                        e.key === "Enter" && phone.length >= 10 && setStep(4)
                      }
                    />
                    <button
                      type="button"
                      onClick={() => phone.length >= 10 && setStep(4)}
                      disabled={phone.length < 10}
                      className="bg-gold hover:bg-gold-light disabled:opacity-40 text-navy font-bold px-6 py-3 rounded-lg whitespace-nowrap transition-colors text-sm"
                      data-ocid="quote_form.phone_submit_button"
                    >
                      확인
                    </button>
                  </div>
                </motion.div>
              )}

              {/* STEP 4 */}
              {step === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-white/50 text-sm mb-2">STEP 04</p>
                  <h3 className="font-display text-2xl font-bold text-white mb-8">
                    성함을 입력해주세요.
                  </h3>
                  <div className="flex gap-3 mb-8">
                    <Input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="홍길동"
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/30 focus:border-gold h-12"
                      data-ocid="quote_form.name_input"
                    />
                  </div>

                  {/* Privacy checkboxes */}
                  <div className="space-y-3 mb-8">
                    <div className="flex items-center gap-3">
                      <Checkbox
                        id="qf-p1"
                        checked={privacy1}
                        onCheckedChange={(v) => setPrivacy1(!!v)}
                        className="border-white/30 data-[state=checked]:bg-gold data-[state=checked]:border-gold"
                      />
                      <label
                        htmlFor="qf-p1"
                        className="text-white/80 text-sm flex items-center gap-2 flex-1"
                      >
                        <span className="text-red-400">*</span>
                        개인정보 수집 및 이용 동의
                        <button
                          type="button"
                          onClick={() => setPrivacyModal(1)}
                          className="text-gold/70 text-xs underline hover:text-gold ml-1"
                        >
                          [전문보기]
                        </button>
                      </label>
                    </div>
                    <div className="flex items-center gap-3">
                      <Checkbox
                        id="qf-p2"
                        checked={privacy2}
                        onCheckedChange={(v) => setPrivacy2(!!v)}
                        className="border-white/30 data-[state=checked]:bg-gold data-[state=checked]:border-gold"
                      />
                      <label
                        htmlFor="qf-p2"
                        className="text-white/80 text-sm flex items-center gap-2 flex-1"
                      >
                        <span className="text-red-400">*</span>
                        개인정보 제3자 제공동의
                        <button
                          type="button"
                          onClick={() => setPrivacyModal(2)}
                          className="text-gold/70 text-xs underline hover:text-gold ml-1"
                        >
                          [전문보기]
                        </button>
                      </label>
                    </div>
                    <div className="flex items-center gap-3">
                      <Checkbox
                        id="qf-p3"
                        checked={privacy3}
                        onCheckedChange={(v) => setPrivacy3(!!v)}
                        className="border-white/30 data-[state=checked]:bg-gold data-[state=checked]:border-gold"
                      />
                      <label
                        htmlFor="qf-p3"
                        className="text-white/80 text-sm flex items-center gap-2 flex-1"
                      >
                        마케팅 활용 및 광고성 정보수신 동의 (선택)
                        <button
                          type="button"
                          onClick={() => setPrivacyModal(3)}
                          className="text-gold/70 text-xs underline hover:text-gold ml-1"
                        >
                          [전문보기]
                        </button>
                      </label>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={
                      !name.trim() || !privacy1 || !privacy2 || isPending
                    }
                    className="w-full bg-gold hover:bg-gold-light disabled:opacity-40 text-navy font-bold py-4 rounded-xl text-base transition-colors flex items-center justify-center gap-2"
                    data-ocid="quote_form.name_submit_button"
                  >
                    {isPending ? (
                      <>
                        <Loader2 className="animate-spin" size={18} />
                        신청 중...
                      </>
                    ) : (
                      "비밀 견적 신청하기"
                    )}
                  </button>
                </motion.div>
              )}

              {/* DONE */}
              {step === "done" && (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="text-center py-6"
                >
                  <div className="flex justify-center mb-6">
                    <div className="w-20 h-20 rounded-full bg-gold/20 flex items-center justify-center">
                      <CheckCircle2 className="text-gold" size={40} />
                    </div>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white mb-3">
                    비밀 견적 신청이 완료되었습니다!
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed mb-8">
                    빠른 시일 내에 담당자가 연락드리겠습니다.
                    <br />
                    카카오채널로도 문의하실 수 있습니다.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <button
                      type="button"
                      onClick={reset}
                      className="border border-white/20 text-white hover:border-gold hover:text-gold px-6 py-3 rounded-xl text-sm transition-colors"
                      data-ocid="quote_form.secondary_button"
                    >
                      다시 신청하기
                    </button>
                    <button
                      type="button"
                      onClick={onClose}
                      className="border border-white/20 text-white hover:border-white hover:text-white/90 px-6 py-3 rounded-xl text-sm transition-colors"
                      data-ocid="quote_form.cancel_button"
                    >
                      닫기
                    </button>
                    <a
                      href="http://pf.kakao.com/_xhSIFG/chat"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#FEE500] text-[#1a1300] font-bold px-6 py-3 rounded-xl text-sm transition-colors hover:bg-yellow-300 flex items-center justify-center gap-2"
                    >
                      카카오톡 상담하기
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Progress info */}
          {step !== "done" && typeof step === "number" && (
            <p className="text-center text-white/30 text-xs mt-6">
              {step} / 4 단계
            </p>
          )}
        </div>
      </div>

      {/* Privacy Modal */}
      <PrivacyModal type={privacyModal} onClose={() => setPrivacyModal(null)} />
    </div>
  );
}
