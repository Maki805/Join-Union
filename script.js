
/* Standalone demo helpers */
html { scroll-behavior: smooth; }
body {
  margin: 0;
  font-family: Arial, Helvetica, sans-serif;
  background: #f5f7fb;
  color: #18202f;
}
.etu-demo-toolbar {
  position: sticky;
  top: 0;
  z-index: 999;
  background: #ffffff;
  border-bottom: 1px solid #d8deea;
  box-shadow: 0 8px 18px rgba(16, 24, 40, 0.08);
}
.etu-demo-toolbar__inner {
  max-width: 1180px;
  margin: 0 auto;
  padding: 12px 20px;
  display: flex;
  gap: 14px;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
}
.etu-demo-toolbar strong { color: #18202f; }
.etu-demo-toolbar code { background: #eef2f7; padding: 2px 6px; border-radius: 6px; }
.etu-demo-toolbar a {
  color: #007a78;
  font-weight: 700;
  text-decoration: none;
}
.etu-demo-toolbar a:hover { text-decoration: underline; }

.etu-join-block-wrapper,
.etu-join-block-wrapper * { box-sizing: border-box; }
.etu-join-block-wrapper { margin: 0 !important; }
.etu-join-union {
  --etu-red: #d71920;
  --etu-red-dark: #b21319;
  --etu-black: #101010;
  --etu-charcoal: #1a1a1a;
  --etu-grey: #ececec;
  --etu-grey-2: #f7f7f7;
  --etu-border: #d9d9d9;
  --etu-white: #ffffff;
  --etu-shell: 1180px;
  --etu-shadow: 0 20px 50px rgba(0,0,0,.14);
  color: var(--etu-black);
  background: var(--etu-white);
  font-family: Inter, Arial, Helvetica, sans-serif;
}
.etu-shell { width: min(calc(100% - 32px), var(--etu-shell)); margin: 0 auto; }
.etu-grid { display: grid; gap: 24px; }
.etu-grid--hero { grid-template-columns: minmax(0, 1.2fr) minmax(320px, .8fr); align-items: start; }
.etu-grid--2, .etu-grid--info, .etu-pay-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.etu-grid--3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.etu-grid--pricing { grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr); align-items: start; }
.etu-section { padding: 88px 0; }
.etu-section--light { background: var(--etu-grey-2); }
.etu-section--overlap { margin-top: -72px; position: relative; z-index: 2; }
.etu-hero {
  padding: 88px 0 140px;
  background: linear-gradient(135deg, rgba(0,0,0,.72), rgba(0,0,0,.5)), linear-gradient(120deg, var(--etu-red) 0%, #c01117 45%, #1a1a1a 100%);
  color: var(--etu-white);
}
.etu-kicker, .etu-eyebrow {
  display: inline-block;
  margin-bottom: 14px;
  padding-bottom: 6px;
  font-size: .8rem;
  line-height: 1;
  font-weight: 800;
  letter-spacing: .12em;
  text-transform: uppercase;
  border-bottom: 3px solid var(--etu-red);
}
.etu-kicker, .etu-kicker--light { color: var(--etu-white); border-bottom-color: rgba(255,255,255,.75); }
.etu-eyebrow { color: var(--etu-red); }
.etu-section-head { max-width: 760px; margin: 0 auto 32px; text-align: center; }
.etu-section-head--left { margin-left: 0; text-align: left; }
.etu-hero h1, .etu-section h2, .etu-section h3 { margin: 0 0 16px; }
.etu-hero h1 {
  max-width: 12ch;
  font-size: clamp(2.6rem, 6vw, 5.1rem);
  line-height: .98;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: -.03em;
}
.etu-highlight { display: block; color: #ffd9db; }
.etu-lead, .etu-section p, .etu-feature-card p, .etu-summary-list p, .etu-result p, .etu-small {
  font-size: 1.04rem;
  line-height: 1.7;
}
.etu-small { color: #555; }
.etu-actions { display: flex; gap: 14px; flex-wrap: wrap; align-items: center; }
.etu-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 54px;
  padding: 0 24px;
  border: 2px solid transparent;
  text-decoration: none;
  font-weight: 800;
  letter-spacing: .01em;
  transition: transform .18s ease, background .18s ease, border-color .18s ease, color .18s ease;
}
.etu-btn:hover { transform: translateY(-1px); }
.etu-btn--primary { background: var(--etu-red); color: var(--etu-white); }
.etu-btn--ghost { background: transparent; color: var(--etu-white); border-color: rgba(255,255,255,.8); }
.etu-btn--light { background: var(--etu-white); color: var(--etu-red); }
.etu-btn--outline { background: transparent; color: var(--etu-white); border-color: rgba(255,255,255,.86); }
.etu-hero-points { list-style: none; padding: 0; margin: 24px 0 0; display: grid; gap: 10px; }
.etu-hero-points li { position: relative; padding-left: 24px; font-weight: 600; }
.etu-hero-points li::before { content: ""; position: absolute; left: 0; top: .55em; width: 10px; height: 10px; background: var(--etu-red); }
.etu-hero__side { display: grid; gap: 18px; }
.etu-language-card, .etu-summary-card, .etu-pathway-box, .etu-feature-card, .etu-link-card {
  background: var(--etu-white);
  color: var(--etu-black);
  box-shadow: var(--etu-shadow);
}
.etu-language-card, .etu-summary-card, .etu-pathway-box { padding: 24px; }
.etu-language-card__top { display: flex; justify-content: space-between; gap: 16px; margin-bottom: 14px; align-items: end; }
.etu-language-card__top span { color: #666; font-size: .95rem; }
.etu-language-switch { display: flex; gap: 8px; flex-wrap: wrap; }
.etu-lang {
  appearance: none; border: 1px solid var(--etu-border); background: var(--etu-grey-2); color: var(--etu-black);
  padding: 10px 12px; font: inherit; font-weight: 700; cursor: pointer;
}
.etu-lang.is-active { background: var(--etu-red); border-color: var(--etu-red); color: var(--etu-white); }
.etu-summary-card__eyebrow { display: inline-block; color: var(--etu-red); font-size: .85rem; font-weight: 800; text-transform: uppercase; letter-spacing: .08em; margin-bottom: 8px; }
.etu-summary-list { display: grid; gap: 16px; }
.etu-summary-list div { padding-top: 16px; border-top: 1px solid var(--etu-border); }
.etu-summary-list div:first-child { padding-top: 0; border-top: 0; }
.etu-summary-list a { color: var(--etu-red); text-decoration: none; font-weight: 700; }
.etu-field span { display: block; margin-bottom: 8px; font-weight: 800; }
.etu-field select {
  width: 100%; min-height: 56px; border: 1px solid var(--etu-border); background: var(--etu-white);
  padding: 0 14px; font: inherit; color: var(--etu-black);
}
.etu-result { margin-top: 18px; padding: 22px; background: #151515; color: var(--etu-white); min-height: 160px; }
.etu-result__placeholder { color: rgba(255,255,255,.75); }
.etu-result h3 { text-transform: uppercase; letter-spacing: -.01em; }
.etu-result__meta { color: rgba(255,255,255,.78); }
.etu-feature-grid { align-items: stretch; }
.etu-feature-card { padding: 28px; border-top: 5px solid var(--etu-red); }
.etu-feature-card__number { display: inline-block; margin-bottom: 14px; font-size: 1.15rem; font-weight: 900; color: var(--etu-red); }
.etu-chip-grid { display: flex; flex-wrap: wrap; gap: 12px; }
.etu-chip {
  display: inline-flex; align-items: center; min-height: 48px; padding: 0 16px; background: var(--etu-white);
  border: 1px solid var(--etu-border); font-weight: 700;
}
.etu-pricing-table { border: 1px solid var(--etu-border); background: var(--etu-white); }
.etu-pricing-row {
  display: grid; grid-template-columns: 1.8fr .7fr; gap: 16px; padding: 18px 20px; border-top: 1px solid var(--etu-border);
}
.etu-pricing-row:first-child { border-top: 0; }
.etu-pricing-row--head { background: #111; color: #fff; font-weight: 800; text-transform: uppercase; font-size: .9rem; }
.etu-link-cards { display: grid; gap: 14px; }
.etu-link-card {
  display: block; padding: 22px; color: var(--etu-black); text-decoration: none; border-left: 5px solid var(--etu-red);
}
.etu-link-card strong { display: block; margin-bottom: 6px; font-size: 1.05rem; }
.etu-link-card span { color: #555; line-height: 1.6; }
.etu-link-list { display: grid; gap: 12px; }
.etu-link-list a {
  display: block; padding: 16px 18px; background: var(--etu-grey-2); color: var(--etu-black); text-decoration: none; font-weight: 800;
  border-left: 5px solid var(--etu-red);
}
.etu-faq details { padding: 16px 0; border-bottom: 1px solid var(--etu-border); }
.etu-faq summary { cursor: pointer; font-weight: 800; }
.etu-cta-box {
  display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 20px; align-items: center;
  background: linear-gradient(135deg, var(--etu-red) 0%, #b81419 100%); color: var(--etu-white); padding: 34px;
}
.etu-actions--cta { justify-content: flex-end; }
@media (max-width: 1024px) {
  .etu-grid--hero, .etu-grid--2, .etu-grid--3, .etu-grid--pricing, .etu-grid--info, .etu-pay-grid, .etu-cta-box { grid-template-columns: 1fr; }
  .etu-hero { padding-bottom: 110px; }
  .etu-section--overlap { margin-top: -48px; }
  .etu-actions--cta { justify-content: flex-start; }
}
@media (max-width: 680px) {
  .etu-section { padding: 64px 0; }
  .etu-shell { width: min(calc(100% - 24px), var(--etu-shell)); }
  .etu-language-card, .etu-summary-card, .etu-pathway-box, .etu-feature-card, .etu-link-card, .etu-cta-box { padding: 20px; }
  .etu-hero h1 { max-width: none; }
  .etu-btn { width: 100%; }
  .etu-actions { display: grid; }
  .etu-pricing-row { grid-template-columns: 1fr; }
}
