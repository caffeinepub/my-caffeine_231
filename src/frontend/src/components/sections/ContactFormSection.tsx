import { RentType } from "@/backend.d";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useSubmitQuoteRequest } from "@/hooks/useQueries";
import { Loader2 } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { PrivacyModal } from "./PrivacyModal";

export function ContactFormSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [carName, setCarName] = useState("");
  const [message, setMessage] = useState("");
  const [privacy1, setPrivacy1] = useState(false);
  const [privacy2, setPrivacy2] = useState(false);
  const [privacy3, setPrivacy3] = useState(false);
  const [privacyModal, setPrivacyModal] = useState<1 | 2 | 3 | null>(null);

  const { mutateAsync, isPending } = useSubmitQuoteRequest();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !carName || !privacy1 || !privacy2) {
      toast.error("필수 항목을 모두 입력하고 동의해주세요.");
      return;
    }
    try {
      await mutateAsync({
        name,
        phone,
        carName,
        rentType: RentType.longTermRental,
        message: message || undefined,
      });
      toast.success(
        "견적 신청이 완료되었습니다! 빠른 시일 내에 연락드리겠습니다.",
      );
      setName("");
      setPhone("");
      setCarName("");
      setMessage("");
      setPrivacy1(false);
      setPrivacy2(false);
      setPrivacy3(false);
    } catch {
      toast.error("신청 중 오류가 발생했습니다. 다시 시도해주세요.");
    }
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left: text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-gold font-medium text-sm tracking-widest uppercase mb-3">
              Free Consultation
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy leading-tight mb-5">
              고객님을 위한
              <br />
              <span className="text-gold">맞춤형 비밀 견적</span>
            </h2>
            <p className="text-gray-500 leading-relaxed mb-8">
              이름, 연락처, 원하시는 차량명만 입력해주시면 담당자가 직접
              연락하여 최저가 견적을 안내해드립니다.
            </p>

            <div className="space-y-4">
              {[
                { icon: "✅", text: "0% 수수료 — 업계 최저가 보장" },
                { icon: "📱", text: "24시간 카카오채널 상담 가능" },
                { icon: "🔒", text: "개인정보 안전 보호" },
                { icon: "🚗", text: "모든 브랜드, 모든 차종 상담 가능" },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-3">
                  <span className="text-lg">{item.icon}</span>
                  <span className="text-gray-600 text-sm">{item.text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <form
              onSubmit={handleSubmit}
              className="bg-gray-50 rounded-2xl p-6 sm:p-8 border border-gray-200"
            >
              <h3 className="font-display text-xl font-bold text-navy mb-6">
                무료 견적 신청
              </h3>

              <div className="space-y-4 mb-6">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="text-gray-700 text-sm font-medium mb-1.5 block"
                  >
                    이름 <span className="text-red-400">*</span>
                  </label>
                  <Input
                    id="contact-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="홍길동"
                    className="bg-white border-gray-200 focus:border-gold h-12"
                    data-ocid="contact.name_input"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="text-gray-700 text-sm font-medium mb-1.5 block"
                  >
                    연락처 <span className="text-red-400">*</span>
                  </label>
                  <Input
                    id="contact-phone"
                    value={phone}
                    onChange={(e) =>
                      setPhone(e.target.value.replace(/\D/g, ""))
                    }
                    placeholder="01012345678"
                    type="tel"
                    className="bg-white border-gray-200 focus:border-gold h-12"
                    data-ocid="contact.phone_input"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-car"
                    className="text-gray-700 text-sm font-medium mb-1.5 block"
                  >
                    차량명 <span className="text-red-400">*</span>
                  </label>
                  <Input
                    id="contact-car"
                    value={carName}
                    onChange={(e) => setCarName(e.target.value)}
                    placeholder="예: 현대 아반떼, 기아 K8"
                    className="bg-white border-gray-200 focus:border-gold h-12"
                    data-ocid="contact.car_input"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-message"
                    className="text-gray-700 text-sm font-medium mb-1.5 block"
                  >
                    문의사항
                  </label>
                  <Textarea
                    id="contact-message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="추가 문의사항이 있으시면 입력해주세요."
                    className="bg-white border-gray-200 focus:border-gold resize-none h-24"
                    data-ocid="contact.message_textarea"
                  />
                </div>
              </div>

              {/* Privacy checkboxes */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3">
                  <Checkbox
                    id="c-p1"
                    checked={privacy1}
                    onCheckedChange={(v) => setPrivacy1(!!v)}
                    data-ocid="contact.privacy1_checkbox"
                  />
                  <label
                    htmlFor="c-p1"
                    className="text-gray-600 text-sm flex items-center gap-2"
                  >
                    <span className="text-red-400">*</span>
                    개인정보 수집 및 이용 동의
                    <button
                      type="button"
                      onClick={() => setPrivacyModal(1)}
                      className="text-gold/70 text-xs underline hover:text-gold"
                    >
                      [전문보기]
                    </button>
                  </label>
                </div>
                <div className="flex items-center gap-3">
                  <Checkbox
                    id="c-p2"
                    checked={privacy2}
                    onCheckedChange={(v) => setPrivacy2(!!v)}
                    data-ocid="contact.privacy2_checkbox"
                  />
                  <label
                    htmlFor="c-p2"
                    className="text-gray-600 text-sm flex items-center gap-2"
                  >
                    <span className="text-red-400">*</span>
                    개인정보 제3자 제공동의
                    <button
                      type="button"
                      onClick={() => setPrivacyModal(2)}
                      className="text-gold/70 text-xs underline hover:text-gold"
                    >
                      [전문보기]
                    </button>
                  </label>
                </div>
                <div className="flex items-center gap-3">
                  <Checkbox
                    id="c-p3"
                    checked={privacy3}
                    onCheckedChange={(v) => setPrivacy3(!!v)}
                    data-ocid="contact.privacy3_checkbox"
                  />
                  <label
                    htmlFor="c-p3"
                    className="text-gray-600 text-sm flex items-center gap-2"
                  >
                    마케팅 활용 및 광고성 정보수신 동의 (선택)
                    <button
                      type="button"
                      onClick={() => setPrivacyModal(3)}
                      className="text-gold/70 text-xs underline hover:text-gold"
                    >
                      [전문보기]
                    </button>
                  </label>
                </div>
              </div>

              <button
                type="submit"
                disabled={isPending}
                className="w-full bg-gold hover:bg-gold-light disabled:opacity-50 text-navy font-bold py-4 rounded-xl text-base transition-all hover:shadow-gold flex items-center justify-center gap-2"
                data-ocid="contact.submit_button"
              >
                {isPending ? (
                  <>
                    <Loader2 className="animate-spin" size={18} />
                    신청 중...
                  </>
                ) : (
                  "지금 견적 받기"
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>

      <PrivacyModal type={privacyModal} onClose={() => setPrivacyModal(null)} />
    </section>
  );
}
