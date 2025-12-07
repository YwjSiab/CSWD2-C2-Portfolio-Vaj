// tools.js

// -------------- Bracket Matcher --------------
// Validates (), [], {} pairs and nesting
function isBalancedBrackets(input) {
  const pairs = { ")": "(", "]": "[", "}": "{" };
  const stack = [];
  for (const ch of input) {
    if (ch === "(" || ch === "[" || ch === "{"){ stack.push(ch);}
    else if (ch === ")" || ch === "]" || ch === "}") {
      if (stack.pop() !== pairs[ch]) {return false;}
    } else {
      // ignore non-bracket characters
    }
  }
  return stack.length === 0;
}

// -------------- Acronym Generator --------------
// Turns "Portable Network Graphics" => "PNG"
function toAcronym(phrase) {
  if (!phrase) {
    return "";
  }
  // split on anything that's not a letter/apostrophe; keep letters & digits
  const words = phrase
    .split(/[^A-Za-z0-9']+/)
    .filter(Boolean);
  return words.map(w => w[0]).join("").toUpperCase();
}

// --- helpers -------------------------------------------------
function wireBracketsTool() {
  const input = document.getElementById("bracketsInput");
  const btn   = document.getElementById("bracketsBtn");
  const out   = document.getElementById("bracketsResult");
  if (!input || !btn || !out) {return;}

  // avoid duplicate listeners on hot reloads
  if (btn.dataset.bound === "1") {return;}
  btn.dataset.bound = "1";

  btn.addEventListener("click", () => {
    const ok = isBalancedBrackets(input.value);
    out.textContent = ok ? "✅ Balanced" : "❌ Not balanced";
  });
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") { e.preventDefault(); btn.click(); }
  });
}

function wireAcronymTool() {
  const input = document.getElementById("acronymInput");
  const btn   = document.getElementById("acronymBtn");
  const out   = document.getElementById("acronymResult");
  if (!input || !btn || !out) 
    {return;}

  if (btn.dataset.bound === "1") {return;}
  btn.dataset.bound = "1";

  btn.addEventListener("click", () => {
    const ac = toAcronym(input.value);
    out.textContent = ac ? `Acronym: ${ac}` : "Enter a phrase";
  });
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") { e.preventDefault(); btn.click(); }
  });
}

// Optional: Resume page text tools
function wireTextTools() {
  const input = document.getElementById("ttInput");
  const out   = document.getElementById("ttOutput");
  const b1    = document.getElementById("ttTitle");
  const b2    = document.getElementById("ttWord");
  const b3    = document.getElementById("ttSlug");
  if (!input || !out || !b1 || !b2 || !b3) {return;}

  if (b1.dataset.bound === "1") {return;}
  b1.dataset.bound = b2.dataset.bound = b3.dataset.bound = "1";

  const titleCase = s => s.replace(/\w\S*/g, t => t[0].toUpperCase() + t.slice(1).toLowerCase());
  const wordCount = s => (s.trim().match(/\b\w+\b/g) || []).length;
  const slugify   = s => s.toLowerCase().replace(/[^\w]+/g, "-").replace(/(^-|-$)/g, "");

  b1.addEventListener("click", () => { input.value = titleCase(input.value); out.textContent = "Converted to Title Case."; });
  b2.addEventListener("click", () => { out.textContent = `Word Count: ${wordCount(input.value)}`; });
  b3.addEventListener("click", () => { out.textContent = slugify(input.value); });
}

// --- master init + auto-run ---------------------------------
export function initTools() {
  wireBracketsTool();
  wireAcronymTool();
  wireTextTools();
  window.__TOOLS_BOOTED__ = true;
}

export function bootTools() {
  if (document.readyState !== "loading") {initTools();}
  else {document.addEventListener("DOMContentLoaded", initTools, { once: true });}
}



// Exported in case you ever want to test them
export { isBalancedBrackets, toAcronym };

