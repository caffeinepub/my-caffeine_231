import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";

interface PrivacyModalProps {
  type: 1 | 2 | 3 | null;
  onClose: () => void;
}

const PRIVACY_CONTENT = {
  1: {
    title: "개인정보 수집 및 이용 동의",
    content: `■ 개인정보 수집·이용 목적
신차 장기렌트/리스 견적 서비스 제공, 고객 상담 및 계약 진행

■ 수집하는 개인정보 항목
필수항목: 이름, 연락처, 관심 차량명
선택항목: 문의사항

■ 개인정보 보유 및 이용기간
- 동의일로부터 3년간 보유 후 파기
- 단, 관계 법령에 의한 보존 의무가 있는 경우 해당 기간 동안 보존

■ 개인정보 수집·이용 거부권 안내
귀하는 개인정보 수집·이용에 대한 동의를 거부할 권리가 있습니다.
단, 동의를 거부하실 경우 견적 서비스 이용이 제한될 수 있습니다.

■ 개인정보처리자
- 상호: 주식회사 주합 (JH Auto Solution)
- 사업자등록번호: 596-81-03695
- 주소: 인천광역시 부평구 주부토로 236, 디동 11층
- 대표번호: 1566-9601`,
  },
  2: {
    title: "개인정보 제3자 제공 동의",
    content: `■ 개인정보를 제공받는 자
렌트사 및 캐피탈사 (견적 제공을 위해 필요한 경우)

■ 제공받는 자의 개인정보 이용 목적
신차 장기렌트/리스 견적 산출 및 심사 진행

■ 제공하는 개인정보 항목
이름, 연락처, 관심 차량명

■ 제공받는 자의 개인정보 보유 및 이용기간
견적 제공 후 즉시 파기 (법령에 따른 보존 기간 제외)

■ 제3자 제공 대상 기업 목록
삼성카드, 신한카드, KB캐피탈, 하나캐피탈, 롯데렌터카, 롯데캐피탈,
롯데오토리스, 메리츠캐피탈, 현대캐피탈, KDB산은캐피탈,
JB우리캐피탈, BNK캐피탈, 농협캐피탈, 우리카드, SK렌터카,
아마존카, ORIX, M캐피탈, CNH프리미어렌탈, 효성캐피탈

■ 동의 거부권
귀하는 개인정보 제3자 제공에 대한 동의를 거부할 권리가 있으나,
거부 시 맞춤형 견적 서비스 이용이 어려울 수 있습니다.`,
  },
  3: {
    title: "마케팅 활용 및 광고성 정보 수신 동의",
    content: `■ 마케팅 활용 목적
신차 렌트/리스 관련 이벤트, 프로모션, 신차 출시 정보, 특가 혜택 안내

■ 마케팅 활용 방법
SMS, 카카오 알림톡, 이메일을 통한 정보 전달

■ 보유 및 이용기간
동의일로부터 2년 (동의 철회 시 즉시 파기)

■ 동의 거부권
귀하는 광고성 정보 수신 동의를 거부할 권리가 있습니다.
단, 동의를 거부하셔도 기본 견적 서비스 이용에는 영향이 없습니다.

■ 동의 철회 방법
고객센터(1566-9601) 또는 카카오채널을 통해 언제든지 수신 거부 가능합니다.

■ 개인정보처리자
주식회사 주합 (JH Auto Solution)
대표번호: 1566-9601`,
  },
};

export function PrivacyModal({ type, onClose }: PrivacyModalProps) {
  if (!type) return null;
  const content = PRIVACY_CONTENT[type];

  return (
    <Dialog open={!!type} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-lg" data-ocid="privacy.modal">
        <DialogHeader>
          <DialogTitle className="text-navy font-display text-lg">
            {content.title}
          </DialogTitle>
        </DialogHeader>
        <ScrollArea className="h-80 mt-4">
          <pre className="text-xs text-gray-600 leading-relaxed whitespace-pre-wrap font-sans">
            {content.content}
          </pre>
        </ScrollArea>
        <div className="flex justify-end mt-4">
          <button
            type="button"
            onClick={onClose}
            className="bg-navy text-white text-sm px-6 py-2 rounded hover:bg-navy-dark transition-colors"
            data-ocid="privacy.modal.close_button"
          >
            확인
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
