import assert from "node:assert";
// WCAG AA contrast for the semantic text pairs used in both themes.
function lum(hex) {
  const c = hex.replace('#','').match(/../g).map((v) => { v = parseInt(v,16)/255;
    return v <= 0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4); });
  return 0.2126*c[0] + 0.7152*c[1] + 0.0722*c[2];
}
function ratio(a,b) { const x=lum(a), y=lum(b); return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05); }
const pairs = [
  ["#263044", "#f3f2ec"],
  ["#283347", "#fbfaf6"],
  ["#55606e", "#fbfaf6"],
  ["#55606e", "#f3f2ec"],
  ["#5d6875", "#fdfcf8"],
  ["#ffffff", "#2f7959"],
  ["#f4f2e9", "#202a3a"],
  ["#b9c1cb", "#202a3a"],
  ["#7ec3a3", "#202a3a"],
  ["#18251f", "#78bd9e"],
  ["#eef1ea", "#141c28"],
  ["#b9c4cf", "#1d2735"],
  ["#8fd0ab", "#1d2735"],
  ["#f0a294", "#3a2723"]
];
for (const [fg,bg] of pairs) assert.ok(ratio(fg,bg) >= 4.5, `${fg} on ${bg} = ${ratio(fg,bg).toFixed(2)}`);
console.log("secure-mcp-bridge theme contrast tests passed");
