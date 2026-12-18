const logTime = new Intl.DateTimeFormat("mn-MN", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
  timeZone: "Asia/Ulaanbaatar",
});

export function rangeLabel(from: string, until: string) {
  const stamp = (iso: string) => {
    const [year, month, day] = iso.split("-");
    return `${year}.${Number(month)}.${day}`;
  };
  if (!from) return "";
  if (!until || from === until) return stamp(from);
  const [fromYear] = from.split("-");
  const [untilYear, untilMonth, untilDay] = until.split("-");
  if (fromYear === untilYear) return `${stamp(from)} – ${Number(untilMonth)}.${untilDay}`;
  return `${stamp(from)} – ${stamp(until)}`;
}

export function isActiveRange(from: string | null, until: string | null, today: string) {
  if (!from || !until || !today) return false;
  return from <= today && today <= until;
}

export function formatPrice(raw: string) {
  const digits = raw.replace(/[^\d]/g, "");
  if (!digits) return "";
  return `${Number(digits).toLocaleString("en-US")}₮`;
}

export function formatAccount(value: string) {
  return value.replace(/(\d{4})(?=\d)/g, "$1 ");
}

export function phoneDigits(value: string) {
  return value.replace(/[^\d+]/g, "");
}

export function formatLogTime(value: string) {
  return logTime.format(new Date(value));
}

export async function copyText(value: string) {
  const pending = navigator.clipboard
    ?.writeText(value)
    .then(() => true)
    .catch(() => false);
  const timedOut = new Promise<boolean>((resolve) => {
    window.setTimeout(() => resolve(false), 500);
  });
  const copied = pending ? await Promise.race([pending, timedOut]) : false;
  if (copied) return;
  const field = document.createElement("textarea");
  field.value = value;
  field.setAttribute("readonly", "");
  field.style.position = "fixed";
  field.style.left = "-9999px";
  document.body.append(field);
  field.select();
  document.execCommand("copy");
  field.remove();
}
