export const clarify = 'Could you repeat your question?';
export const stopped =
  'I stopped a repeating response. Please rephrase your question.';

// Compare a normalized copy only. Keep identifiers, case and formatting intact
// in the actual question sent to retrieval and the model.
const rows = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];
export function hasQuestion(text: string) {
  const value = text
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[0-9#*]\uFE0F?\u20E3/gu, '')
    .replace(/[\p{White_Space}\p{Default_Ignorable_Code_Point}]/gu, '');
  if (/[\p{Cc}\p{Cs}]/u.test(value)) return false;
  const tokens = value.match(/[\p{L}\p{N}]/gu);
  if (!tokens) return false;
  if (tokens.length <= 1 && value.length >= 12) return false;
  if ((value.match(/\uFFFD/g)?.length ?? 0) >= tokens.length) return false;
  const compact = tokens.join('');
  // Numeric settings and error codes are valid short follow-ups.
  if (/^\p{N}+$/u.test(compact)) return true;
  if (/^(um+|uh+)$/u.test(compact)) return false;
  if (/^(.)\1{4,}$/u.test(compact) || /^(.{2,12})\1{3,}$/u.test(compact))
    return false;
  const keys = compact.replace(/\d+$/, '');
  if (
    keys.length >= 4 &&
    rows.some(
      (row) => row.includes(keys) || row.includes([...keys].reverse().join('')),
    )
  )
    return false;
  return true;
}

// Check across streaming chunk boundaries, including a whole loop in one chunk.
// Bound the suffix scan and ignore short runs such as valid numeric constants.
export function repetitionGuard() {
  let tail = '';
  return (delta: string) => {
    for (const char of delta) {
      if (/\s/u.test(char)) continue;
      tail = (tail + char).slice(-288);
      for (let size = 4; size <= 96 && size * 3 <= tail.length; size++) {
        const unit = tail.slice(-size);
        if (!tail.endsWith(unit, tail.length - size)) continue;
        const count = size < 8 ? 5 : 3;
        if (tail.endsWith(unit.repeat(count)) && /\p{L}/u.test(unit))
          return true;
      }
    }
    return false;
  };
}
