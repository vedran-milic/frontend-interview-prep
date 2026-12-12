export function splitInlineCode(text) {
  const source = String(text ?? "");
  const parts = [];
  const pattern = /`([^`]+)`/g;
  let last = 0;
  for (const match of source.matchAll(pattern)) {
    if (match.index > last) parts.push({ code: false, text: source.slice(last, match.index) });
    parts.push({ code: true, text: match[1] });
    last = match.index + match[0].length;
  }
  if (last < source.length || parts.length === 0) parts.push({ code: false, text: source.slice(last) });
  return parts;
}
