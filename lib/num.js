const AR = '٠١٢٣٤٥٦٧٨٩';
export function ar(n, pad = 2) {
  return String(n).padStart(pad, '0').replace(/\d/g, (d) => AR[Number(d)]);
}
