<!doctype html>
<html lang="en-NZ">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>E tū Join Union — Actionable HTML Demo</title>
  <meta name="description" content="Standalone actionable HTML version of the E tū Join Union block.">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="etu-demo-toolbar" role="region" aria-label="Demo information">
    <div class="etu-demo-toolbar__inner">
      <div>
        <strong>Actionable HTML demo</strong> — open this file in a browser. Update links in the <code>data-*</code> attributes on the main section.
      </div>
      <div>
        <a href="#etu-join-pathway">Test joining pathway</a> · <a href="https://membership.etu.nz">Membership portal</a>
      </div>
    </div>
  </div>

<section class="etu-join-block-wrapper alignfull"
    data-member-count="50,000"
    data-support-phone="0800 1 UNION"
    data-support-phone-raw="0800186466"
    data-support-email="support@etu.nz"
    data-payroll-url="https://membership.etu.nz"
    data-personal-payer-url="https://membership.etu.nz"
    data-credit-card-url="https://membership.etu.nz"
    data-terms-url="#terms"
    data-constitution-url="#constitution"
    data-fees-terms-url="#fees-terms"
>
  <div class="etu-join-union" data-etu-join-block>
    <section class="etu-hero">
      <div class="etu-shell etu-grid etu-grid--hero">
        <div class="etu-hero__content">
          <span class="etu-kicker" data-i18n="kicker">Join E tū</span>
          <h1>
            <span data-i18n="heroTitleStart">Join</span>
            <span class="etu-highlight"><span class="etu-member-count">50,000</span> <span data-i18n="heroMembers">workers</span></span>
            <span data-i18n="heroTitleEnd">building better jobs and stronger communities together.</span>
          </h1>
          <p class="etu-lead" data-i18n="heroBody">Become part of Aotearoa New Zealand’s largest private sector union. Get support at work, stand together with your workmates, and help build fairer workplaces across the country.</p>
          <div class="etu-actions">
            <a class="etu-btn etu-btn--primary" href="#etu-join-pathway" data-i18n="joinNow">Join now</a>
            <a class="etu-btn etu-btn--ghost" href="#etu-why-join" data-i18n="whyJoin">Why join</a>
          </div>
          <ul class="etu-hero-points">
            <li data-i18n="point1">Workplace support and representation</li>
            <li data-i18n="point2">Collective strength for fair pay and safer work</li>
            <li data-i18n="point3">Campaigns and a stronger voice in our communities</li>
          </ul>
        </div>
        <aside class="etu-hero__side">
          <div class="etu-language-card">
            <div class="etu-language-card__top">
              <strong data-i18n="languageLabel">Read this page in</strong>
              <span data-i18n="languageHelp">Choose a language</span>
            </div>
            <div class="etu-language-switch" role="group" aria-label="Language selector">
              <button type="button" class="etu-lang is-active" data-lang="en">English</button>
              <button type="button" class="etu-lang" data-lang="mi">Te Reo Māori</button>
              <button type="button" class="etu-lang" data-lang="sm">Samoan</button>
              <button type="button" class="etu-lang" data-lang="to">Tongan</button>
              <button type="button" class="etu-lang" data-lang="zh">中文</button>
              <button type="button" class="etu-lang" data-lang="hi">हिन्दी</button>
              <button type="button" class="etu-lang" data-lang="fil">Filipino</button>
            </div>
          </div>

          <div class="etu-summary-card">
            <span class="etu-summary-card__eyebrow" data-i18n="quickPath">Quick path</span>
            <h2 data-i18n="quickTitle">Choose the right way to join</h2>
            <div class="etu-summary-list">
              <div>
                <strong data-i18n="quickCollective">Collective agreement at your workplace?</strong>
                <p data-i18n="quickCollectiveBody">Use payroll deduction if there is an E tū collective agreement where you work.</p>
              </div>
              <div>
                <strong data-i18n="quickIndividual">Individual agreement or personal payer?</strong>
                <p data-i18n="quickIndividualBody">Use the personal payer pathway if you are not covered by an E tū collective agreement.</p>
              </div>
              <div>
                <strong data-i18n="needHelp">Need help?</strong>
                <p><a href="tel:0800186466">0800 1 UNION</a><br><a href="mailto:support@etu.nz">support@etu.nz</a></p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>

    <section id="etu-join-pathway" class="etu-section etu-section--overlap">
      <div class="etu-shell">
        <div class="etu-section-head">
          <span class="etu-eyebrow" data-i18n="startHere">Start here</span>
          <h2 data-i18n="pathTitle">Find your joining pathway</h2>
          <p data-i18n="pathBody">Answer two quick questions and we will point you to the right option for joining E tū.</p>
        </div>
        <div class="etu-pathway-box">
          <div class="etu-grid etu-grid--2">
            <label class="etu-field">
              <span data-i18n="agreementLabel">What kind of employment agreement do you have?</span>
              <select data-agreement>
                <option value="" data-i18n="selectOption">Select an option</option>
                <option value="collective" data-i18n="agreementCollective">There is an E tū collective agreement at my workplace</option>
                <option value="individual" data-i18n="agreementIndividual">I am on an individual agreement / personal payer</option>
              </select>
            </label>
            <label class="etu-field">
              <span data-i18n="hoursLabel">How many hours do you usually work each week?</span>
              <select data-hours>
                <option value="" data-i18n="selectOption">Select an option</option>
                <option value="lt20" data-i18n="hoursLt20">Less than 20 hours</option>
                <option value="20to34" data-i18n="hours20to34">20–34 hours</option>
                <option value="35plus" data-i18n="hours35plus">35 hours or more</option>
                <option value="freelance" data-i18n="hoursFreelance">Freelance journalist or musician</option>
              </select>
            </label>
          </div>
          <div class="etu-result" data-result>
            <div class="etu-result__placeholder" data-i18n="resultPlaceholder">Choose your agreement type and weekly hours to see your recommended joining option.</div>
          </div>
        </div>
      </div>
    </section>

    <section id="etu-why-join" class="etu-section">
      <div class="etu-shell">
        <div class="etu-section-head etu-section-head--left">
          <span class="etu-eyebrow" data-i18n="whyEyebrow">Why join</span>
          <h2 data-i18n="whyTitle">Stronger together at work and in our communities</h2>
        </div>
        <div class="etu-grid etu-grid--3 etu-feature-grid">
          <article class="etu-feature-card">
            <span class="etu-feature-card__number">01</span>
            <h3 data-i18n="feature1Title">Support when it matters</h3>
            <p data-i18n="feature1Body">Get workplace representation, practical advice, and support from a union that stands with working people every day.</p>
          </article>
          <article class="etu-feature-card">
            <span class="etu-feature-card__number">02</span>
            <h3 data-i18n="feature2Title">Collective power for better work</h3>
            <p data-i18n="feature2Body">Members stand together for fair pay, better conditions, stronger health and safety, and more respect on the job.</p>
          </article>
          <article class="etu-feature-card">
            <span class="etu-feature-card__number">03</span>
            <h3 data-i18n="feature3Title">A bigger voice for change</h3>
            <p data-i18n="feature3Body">Join campaigns, education, and advocacy that improve working lives and strengthen our communities across Aotearoa.</p>
          </article>
        </div>
      </div>
    </section>

    <section class="etu-section etu-section--light">
      <div class="etu-shell">
        <div class="etu-section-head etu-section-head--left">
          <span class="etu-eyebrow" data-i18n="industriesEyebrow">Industries we cover</span>
          <h2 data-i18n="industriesTitle">Who can join E tū?</h2>
          <p data-i18n="industriesBody">E tū mainly covers workers in these industries.</p>
        </div>
        <div class="etu-chip-grid">
          <span class="etu-chip" data-i18n="industry1">Aviation</span>
          <span class="etu-chip" data-i18n="industry2">Communications</span>
          <span class="etu-chip" data-i18n="industry3">Community Support</span>
          <span class="etu-chip" data-i18n="industry4">Engineering, Infrastructure and Extractions</span>
          <span class="etu-chip" data-i18n="industry5">Manufacturing and Food</span>
          <span class="etu-chip" data-i18n="industry6">Public and Commercial Services</span>
        </div>
      </div>
    </section>

    <section class="etu-section">
      <div class="etu-shell">
        <div class="etu-grid etu-grid--pricing">
          <div>
            <span class="etu-eyebrow" data-i18n="feesEyebrow">Membership fees</span>
            <h2 data-i18n="feesTitle">Simple weekly fees</h2>
            <p data-i18n="feesBody">These are the weekly fees for members from 1 April 2026 to 31 March 2027.</p>
            <p class="etu-small" data-i18n="feesNote">Fees increase on 1 April each year in line with the Consumer Price Index from the previous year, under E tū policy.</p>
          </div>
          <div class="etu-pricing-table" role="table" aria-label="E tū membership fees">
            <div class="etu-pricing-row etu-pricing-row--head" role="row">
              <div role="columnheader" data-i18n="pricingHeaderHours">Hours worked</div>
              <div role="columnheader" data-i18n="pricingHeaderFee">Weekly fee</div>
            </div>
            <div class="etu-pricing-row" role="row"><div role="cell" data-i18n="hoursLt20">Less than 20 hours</div><div role="cell">$5.08</div></div>
            <div class="etu-pricing-row" role="row"><div role="cell" data-i18n="hours20to34">20–34 hours</div><div role="cell">$8.11</div></div>
            <div class="etu-pricing-row" role="row"><div role="cell" data-i18n="hours35plus">35 hours or more</div><div role="cell">$10.15</div></div>
            <div class="etu-pricing-row" role="row"><div role="cell" data-i18n="hoursFreelance">Freelance journalist or musician</div><div role="cell">$5.08</div></div>
          </div>
        </div>
      </div>
    </section>

    <section class="etu-section etu-section--light">
      <div class="etu-shell">
        <div class="etu-grid etu-grid--2 etu-pay-grid">
          <div>
            <span class="etu-eyebrow" data-i18n="paymentEyebrow">Payment options</span>
            <h2 data-i18n="paymentTitle">Choose how you want to pay</h2>
            <p data-i18n="paymentBody">If you are new or rejoining, membership fees can be paid by direct debit, credit card, or payroll deduction.</p>
          </div>
          <div class="etu-link-cards">
            <a class="etu-link-card" href="https://membership.etu.nz"><strong data-i18n="payrollTitle">Payroll deduction</strong><span data-i18n="payrollBody">Best if there is an E tū collective agreement at your workplace.</span></a>
            <a class="etu-link-card" href="https://membership.etu.nz"><strong data-i18n="directDebitTitle">Direct debit / personal payer</strong><span data-i18n="directDebitBody">Best if you are on an individual agreement or paying personally.</span></a>
            <a class="etu-link-card" href="https://membership.etu.nz"><strong data-i18n="creditTitle">Credit card</strong><span data-i18n="creditBody">Use credit card if that is the most convenient option for you.</span></a>
          </div>
        </div>
      </div>
    </section>

    <section class="etu-section">
      <div class="etu-shell">
        <div class="etu-grid etu-grid--2 etu-grid--info">
          <div>
            <span class="etu-eyebrow" data-i18n="termsEyebrow">Terms and information</span>
            <h2 data-i18n="termsTitle">Important membership information</h2>
            <div class="etu-link-list">
              <a href="#terms" data-i18n="termsLink">Terms of Membership</a>
              <a href="#constitution" data-i18n="constitutionLink">Union constitution</a>
              <a href="#fees-terms" data-i18n="feesLink">More about paying union fees</a>
            </div>
          </div>
          <div>
            <span class="etu-eyebrow" data-i18n="faqEyebrow">Frequently asked questions</span>
            <div class="etu-faq">
              <details open>
                <summary data-i18n="faq1Q">Who can help if I am not sure whether I can join?</summary>
                <p data-i18n="faq1A">Call Union Support and our team can talk through your eligibility, workplace coverage, and the best joining option for you.</p>
              </details>
              <details>
                <summary data-i18n="faq2Q">Can I join if there is no E tū collective agreement at my workplace?</summary>
                <p data-i18n="faq2A">Yes. If you are on an individual employment agreement and there is no E tū collective agreement at your workplace, you can still join through the personal payer pathway.</p>
              </details>
              <details>
                <summary data-i18n="faq3Q">What if I need help with the form?</summary>
                <p data-i18n="faq3A">Call or email Union Support and we can help you choose the right form and complete the process.</p>
              </details>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="etu-section etu-section--cta">
      <div class="etu-shell etu-cta-box">
        <div>
          <span class="etu-kicker etu-kicker--light" data-i18n="ctaEyebrow">Join E tū today</span>
          <h2 data-i18n="ctaTitle">Stand with 50,000 workers across Aotearoa.</h2>
          <p data-i18n="ctaBody">Join now, get support at work, and help build stronger jobs and stronger communities.</p>
        </div>
        <div class="etu-actions etu-actions--cta">
          <a class="etu-btn etu-btn--light" href="#etu-join-pathway" data-i18n="ctaButtonPrimary">Choose my joining option</a>
          <a class="etu-btn etu-btn--outline" href="tel:0800186466" data-i18n="ctaButtonSecondary">Call Union Support</a>
        </div>
      </div>
    </section>
  </div>
</section>


  <section class="etu-section etu-section--light" id="terms">
    <div class="etu-shell">
      <div class="etu-section-head etu-section-head--left">
        <span class="etu-eyebrow">Demo link area</span>
        <h2>Terms, Constitution and Fee Information Links</h2>
        <p>In production, replace <code>#terms</code>, <code>#constitution</code>, and <code>#fees-terms</code> in <code>index.html</code> with the real E tū page URLs.</p>
      </div>
      <div class="etu-grid etu-grid--3 etu-feature-grid">
        <article class="etu-feature-card" id="constitution">
          <span class="etu-feature-card__number">01</span>
          <h3>Union Constitution</h3>
          <p>Connect this card to the live constitution page or PDF.</p>
        </article>
        <article class="etu-feature-card" id="fees-terms">
          <span class="etu-feature-card__number">02</span>
          <h3>Fee Terms</h3>
          <p>Connect this card to the latest fee policy or member fee terms page.</p>
        </article>
        <article class="etu-feature-card">
          <span class="etu-feature-card__number">03</span>
          <h3>Membership Terms</h3>
          <p>Connect this card to the live terms of membership page.</p>
        </article>
      </div>
    </div>
  </section>

  <script src="script.js"></script>
</body>
</html>
