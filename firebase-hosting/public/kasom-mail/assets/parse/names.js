/* Kasom Mail — file names that are safe to save, on their own and inside a ZIP. */
const DROP = /[\0-\x1f\x7f-\x9f\u202a-\u202e\u2066-\u2069\u200b\u200e\u200f\u2028\u2029\u2060\u061c\ufeff\ufff9-\ufffb]/g;
const RESERVED = /^(?:con|prn|aux|nul|conin\$|conout\$|com[0-9¹²³]|lpt[0-9¹²³])(?:\.|$)/i;
const RISKY = /\.(?:exe|dmg|pkg|js|vbs|bat|scr|command|cmd|com|msi|ps1|jar|hta|lnk|sh|wsf|wsh|jse|vbe|pif|cpl|reg|app|iso|img)$/i;
const size = (s) => new TextEncoder().encode(s).length;

const cut = (s, max) => {
  const chars = [...s];
  while (size(chars.join("")) > max) chars.length = Math.min(chars.length - 1, Math.ceil(chars.length * 0.9));
  return chars.join("");
};
const split = (name) => {
  const dot = name.lastIndexOf(".");
  return dot > 0 && name.length - dot <= 17 ? [name.slice(0, dot), name.slice(dot)] : [name, ""];
};

export function safeName(raw, fallback = "attachment") {
  const all = String(raw ?? "");
  let name = (all.length > 4096 ? all.slice(0, 1024) + all.slice(-1024) : all).normalize("NFC").replace(/[\ud800-\udbff](?![\udc00-\udfff])|(?<![\ud800-\udbff])[\udc00-\udfff]/g, "").replace(DROP, "");
  name = name.split(/[\\/]/).pop();
  name = name.replace(/[<>:"|?*]/g, "_").replace(/\s+/g, " ").replace(/^[ ]+|[. ]+$/g, "").replace(/^\.+/, "_");
  if (!name || /^_+$/.test(name)) name = fallback;
  if (RESERVED.test(name)) name = `_${name}`;
  const [stem, ext] = split(name);
  return cut(stem, 180 - size(ext)).replace(/[. ]+$/, "") + ext;
}

/** Safe names, all different even on disks that ignore upper and lower case. */
export function safeNames(list) {
  const used = new Set();
  const key = (s) => s.normalize("NFKC").toLowerCase();
  return list.map((raw, i) => {
    const name = safeName(raw, `attachment-${i + 1}`);
    const [stem, ext] = split(name);
    let next = name;
    for (let n = 2; used.has(key(next)); n++) next = `${stem} (${n})${ext}`;
    used.add(key(next));
    return next;
  });
}
export const isRisky = (name) => RISKY.test(name);
