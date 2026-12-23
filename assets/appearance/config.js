// Which of the site's own variables the appearance control may change.
(() => {
  const root = document.documentElement, th = root.lang === "th"
  const roles = { bg: "--bg", surface: "--surface", text: "--text", muted: "--muted", accent: "--accent", onAccent: "--on-accent", line: "--line" }
  window.APPEARANCE_CONFIG = {
    storageKey: "levara-sauna-appearance", roles, modes: { light: {}, dark: {} },
    tokens: [...Object.values(roles), "--hinoki", "--ember", "--pool", "--font", "--radius"],
    map: { "--tw-radius": ["--radius"], "--tw-ease": ["--ease"] },
    groups: ["colours", "mode", "fonts", "type", "radius", "spacing", "shadow", "motion", "language"],
    fonts: [{ id: "anuphan", label: "Anuphan", stack: 'Anuphan, "Noto Sans Thai", sans-serif' }],
    languages: [{ code: "en", label: "English" }, { code: "th", label: "ไทย" }]
  }
  const name = () => document.querySelector(".twb-launcher")?.setAttribute("aria-label", th ? "ปรับหน้าตา" : "Customize appearance")
  addEventListener("load", () => { name(); setTimeout(name, 800) })
  const go = (e) => {
    const want = e.detail?.code || e.detail?.language || e.detail, docs = /docs/.test(location.pathname)
    if ((want === "th") !== th && (want === "th" || want === "en")) location.href = (docs ? "docs" : "index") + (want === "th" ? "-th" : "") + ".html"
  }
  addEventListener("appearance:language", go); document.addEventListener("appearance:language", go)
})()
