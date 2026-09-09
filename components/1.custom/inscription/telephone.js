function nationalDigits(raw) {
  let digits = String(raw).replace(/\D/g, "");
  if (digits.startsWith("0041")) digits = `0${digits.slice(4)}`;
  else if (digits.startsWith("41") && digits.length >= 11)
    digits = `0${digits.slice(2)}`;
  else if (digits.length === 9 && !digits.startsWith("0"))
    digits = `0${digits}`;
  return digits;
}

export function formatSwissPhone(raw) {
  const digits = nationalDigits(raw).slice(0, 10);
  return [
    digits.slice(0, 3),
    digits.slice(3, 6),
    digits.slice(6, 8),
    digits.slice(8, 10),
  ]
    .filter(Boolean)
    .join(" ");
}

export function normalizeSwissPhone(raw) {
  const digits = nationalDigits(raw);
  if (!/^0[2-9]\d{8}$/.test(digits)) return { ok: false };
  return { ok: true, value: `+41${digits.slice(1)}` };
}
