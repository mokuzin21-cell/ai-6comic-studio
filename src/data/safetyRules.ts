export const EDUCATION_SAFETY_RULES: string[] = [
  '학생의 실제 피해 경험을 공개하도록 요구하지 않습니다.',
  '모든 이야기는 가상의 상황으로 안전하게 만들 수 있습니다.',
  '감정에는 정답과 오답이 없으며 모든 감정을 존중합니다.',
  '특정 외모, 장애, 행동을 비하하거나 놀리지 않습니다.',
  '위험한 상황에서 주인공을 탓하지 않고 안전한 대처와 도움 요청을 응원합니다.',
  '원하지 않는 행동을 거절할 권리를 존중하고, 억지로 화해하거나 사과를 받아주도록 강요하지 않습니다.',
  '실제 주소, 전화번호, 비밀번호, 인증번호 같은 개인정보는 입력하지 않습니다.',
  '폭력적이거나 지나치게 무서운 장면, 신체 노출은 포함하지 않습니다.',
];

const SENSITIVE_PII_PATTERNS: { pattern: RegExp; reason: string }[] = [
  {
    pattern: /\b01[016789][-\s]?\d{3,4}[-\s]?\d{4}\b/,
    reason: '전화번호처럼 보이는 숫자가 있어요. 실제 전화번호는 적지 않아도 괜찮아요.',
  },
  {
    pattern: /\b\d{6}[-\s]?[1-4]\d{6}\b/,
    reason: '주민등록번호처럼 보이는 숫자가 있어요. 개인정보는 입력하지 말아 주세요.',
  },
  {
    pattern: /(비밀번호|인증번호|패스워드)\s*[:：]?\s*\S+/i,
    reason: '비밀번호나 인증번호는 절대 입력하지 마세요.',
  },
];

export function checkSafeInput(text: string): { isSafe: boolean; warning?: string } {
  const trimmed = text.trim();
  if (!trimmed) return { isSafe: true };
  for (const rule of SENSITIVE_PII_PATTERNS) {
    if (rule.pattern.test(trimmed)) {
      return { isSafe: false, warning: rule.reason };
    }
  }
  return { isSafe: true };
}
