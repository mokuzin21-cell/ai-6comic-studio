/**
 * 한국어 받침 유무에 따라 자연스러운 조사(은/는, 이/가, 을/를, 와/과, 으로/로)를 붙이는 도우미
 */
export function hasFinalConsonant(word: string): boolean {
  const cleaned = word.trim().replace(/['"”’)\].!?\s]+$/g, '');
  if (!cleaned) return false;
  const lastChar = cleaned.charCodeAt(cleaned.length - 1);

  // 한글 음절 범위 (가 ~ 힣)
  if (lastChar >= 0xac00 && lastChar <= 0xd7a3) {
    return (lastChar - 0xac00) % 28 !== 0;
  }

  // 숫자 끝자리 발음 기준 (0, 1, 3, 6, 7, 8은 받침 있음)
  const lastDigit = cleaned[cleaned.length - 1];
  if (/[013678]/.test(lastDigit)) return true;
  if (/[2459]/.test(lastDigit)) return false;

  return false;
}

export function attachParticle(
  word: string,
  pair: '은/는' | '이/가' | '을/를' | '와/과' | '으로/로'
): string {
  const trimmed = word.trim();
  if (!trimmed) return '';
  const hasBatchim = hasFinalConsonant(trimmed);

  switch (pair) {
    case '은/는':
      return `${trimmed}${hasBatchim ? '은' : '는'}`;
    case '이/가':
      if (trimmed === '나') return '내가';
      if (trimmed === '저') return '제가';
      return `${trimmed}${hasBatchim ? '이' : '가'}`;
    case '을/를':
      return `${trimmed}${hasBatchim ? '을' : '를'}`;
    case '와/과':
      return `${trimmed}${hasBatchim ? '과' : '와'}`;
    case '으로/로': {
      // ㄹ 받침 예외 처리
      const cleaned = trimmed.replace(/['"”’)\].!?\s]+$/g, '');
      const lastChar = cleaned.charCodeAt(cleaned.length - 1);
      const isRieul =
        lastChar >= 0xac00 && lastChar <= 0xd7a3 && (lastChar - 0xac00) % 28 === 8;
      if (!hasBatchim || isRieul) return `${trimmed}로`;
      return `${trimmed}으로`;
    }
  }
}

export function joinUniqueKorean(items: string[], separator = ', '): string {
  const seen = new Set<string>();
  const unique: string[] = [];
  for (const item of items) {
    const clean = item.trim();
    if (!clean || seen.has(clean)) continue;
    seen.add(clean);
    unique.push(clean);
  }
  return unique.join(separator);
}

export function stripTrailingPeriod(text: string): string {
  return text.trim().replace(/[.。]+$/, '');
}
