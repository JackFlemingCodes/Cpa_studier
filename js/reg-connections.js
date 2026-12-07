/* Cross-links between REG topics, grouped into themes.
 * Topic ids are "<areaId>-<topicIndex>" (see reg-data.js), e.g. "a3-0" = Basis rules.
 * Each link reads naturally as "from → to: why".
 */
window.REG_LINKS = {
  themes: [
    { id: "basis", name: "Basis", color: "#d97706",
      desc: "Basis starts in Property Transactions, then decides gain and loss limits for every entity." },
    { id: "flow", name: "The Form 1040 flow", color: "#2563eb",
      desc: "Gross income → adjustments → AGI → deductions → taxable income → credits." },
    { id: "character", name: "Character of gain & loss", color: "#0891b2",
      desc: "Ordinary or capital, and the rules that change depending on who sells." },
    { id: "losses", name: "Loss limits", color: "#dc2626",
      desc: "Basis → at-risk → passive, plus disallowed losses and entity-specific caps." },
    { id: "entity", name: "Business law ↔ entity tax", color: "#16a34a",
      desc: "The legal form decides liability; the tax form decides who pays and how." },
    { id: "ethics", name: "Ethics & penalties", color: "#7c3aed",
      desc: "Who sets the rules for practitioners, and who pays when they're broken." }
  ],
  links: [
    // ----- Basis -----
    { from: "a3-0", to: "a5-1", theme: "basis", why: "In a §351 formation, stock basis = property basis + gain recognized − boot − liabilities assumed." },
    { from: "a3-0", to: "a5-2", theme: "basis", why: "S corp stock basis starts with contributed property's basis, then moves each year with income, distributions and losses." },
    { from: "a3-0", to: "a5-3", theme: "basis", why: "Outside basis starts with contributed property's carryover basis, plus the partner's share of partnership debt." },
    { from: "a3-0", to: "a3-4", theme: "basis", why: "Gifts carry over the donor's basis (dual basis for losses), and inherited property steps up to FMV. Lifetime gift vs. inheritance changes the heir's basis." },
    { from: "a3-3", to: "a3-0", theme: "basis", why: "Nonrecognition defers gain by pushing it into the replacement property's basis, and wash-sale losses get added to the new shares' basis." },
    { from: "a3-0", to: "a4-5", theme: "basis", why: "Basis is the first of the three loss limits, applied before at-risk and passive." },
    { from: "a5-1", to: "a5-3", theme: "basis", why: "Distributions reduce basis in both: a corporation follows E&P → return of basis → gain, and a partnership is tax-free until cash exceeds outside basis." },

    // ----- Form 1040 flow -----
    { from: "a4-0", to: "a4-1", theme: "flow", why: "Gross income minus above-the-line adjustments equals AGI." },
    { from: "a4-1", to: "a4-2", theme: "flow", why: "AGI sets the floors and caps for itemized deductions: 7.5% for medical, 60% for cash gifts to charity." },
    { from: "a4-3", to: "a4-2", theme: "flow", why: "Filing status sets the standard deduction you compare against itemizing." },
    { from: "a4-2", to: "a4-4", theme: "flow", why: "Taxable income produces the tax, and then credits reduce it dollar for dollar." },
    { from: "a4-3", to: "a4-4", theme: "flow", why: "Qualifying children and dependents unlock the Child Tax Credit, EIC and the dependent care credit." },
    { from: "a3-4", to: "a4-0", theme: "flow", why: "Gifts and inheritances are excluded from the recipient's gross income. Transfer tax, if any, is the donor's or estate's problem." },
    { from: "a5-1", to: "a4-0", theme: "flow", why: "Corporate distributions are dividend income to the shareholder to the extent of E&P." },
    { from: "a5-3", to: "a4-1", theme: "flow", why: "A general partner's share of income and guaranteed payments are subject to SE tax, and half of SE tax is an above-the-line deduction." },
    { from: "a5-4", to: "a4-2", theme: "flow", why: "Gifts to §501(c)(3) organizations are itemized charitable deductions for the donor." },

    // ----- Character -----
    { from: "a3-1", to: "a3-2", theme: "character", why: "A net §1231 gain is treated as long-term capital gain, but depreciation recapture turns part of it into ordinary income first." },
    { from: "a3-1", to: "a5-0", theme: "character", why: "C corps get no special capital gain rate and can't deduct net capital losses against ordinary income: 3 years back, 5 forward." },
    { from: "a3-2", to: "a5-0", theme: "character", why: "Corporations also recapture 20% of §1250 straight-line depreciation as ordinary income under §291." },
    { from: "a3-1", to: "a4-0", theme: "character", why: "Capital gains are gross income, and netting short-term vs. long-term decides the rate." },
    { from: "a5-3", to: "a3-1", theme: "character", why: "K-1s separately state capital gains and losses so partners (and S corp shareholders) keep their character." },
    { from: "a5-2", to: "a3-2", theme: "character", why: "A converted S corp that sells appreciated assets within 5 years pays built-in gains tax on top of the pass-through character." },

    // ----- Loss limits -----
    { from: "a4-5", to: "a5-3", theme: "losses", why: "Partners apply basis, then at-risk, then passive limits to their share of losses." },
    { from: "a4-5", to: "a5-2", theme: "losses", why: "S corp shareholders face the same basis → at-risk → passive order." },
    { from: "a5-2", to: "a5-3", theme: "losses", why: "Key difference: partnership basis includes a share of entity debt, while S corp basis counts only loans the shareholder made personally." },
    { from: "a3-3", to: "a3-1", theme: "losses", why: "Wash-sale and related-party (§267) rules disallow capital losses you'd otherwise deduct." },
    { from: "a3-1", to: "a4-5", theme: "losses", why: "Individuals cap net capital losses at $3,000 a year, a separate limit from the passive rules." },
    { from: "a5-0", to: "a4-2", theme: "losses", why: "Charitable deduction caps differ: 10% of taxable income for C corps vs. a percentage of AGI for individuals." },

    // ----- Business law ↔ entity tax -----
    { from: "a2-4", to: "a5-0", theme: "entity", why: "Shareholders have limited liability, but C corp income is taxed twice: at the entity and again as dividends." },
    { from: "a2-4", to: "a5-2", theme: "entity", why: "An S corporation keeps the corporate liability shield but passes income through. Eligibility rules (100 shareholders, one class of stock) are tax rules, not corporate law." },
    { from: "a2-4", to: "a5-3", theme: "entity", why: "General partners are personally liable, and the partnership pays no income tax. Income flows to partners on K-1s." },
    { from: "a2-0", to: "a2-4", theme: "entity", why: "Every partner is an agent of the partnership, so agency rules decide when one partner binds the firm." },
    { from: "a2-1", to: "a2-2", theme: "entity", why: "A security agreement is a contract. Article 9 adds attachment, perfection and priority on top of it." },
    { from: "a2-2", to: "a2-3", theme: "entity", why: "In bankruptcy, perfected creditors are paid from their collateral first. Unperfected interests can be avoided by the trustee." },
    { from: "a2-4", to: "a2-3", theme: "entity", why: "A surety stays fully liable even when the debtor files for bankruptcy. That's the whole point of the guarantee." },
    { from: "a2-1", to: "a2-4", theme: "entity", why: "Promises to answer for another's debt fall under the statute of frauds and must be in writing." },
    { from: "a2-3", to: "a1-3", theme: "entity", why: "Recent income taxes are priority claims and usually aren't discharged in bankruptcy." },

    // ----- Ethics & penalties -----
    { from: "a1-0", to: "a1-1", theme: "ethics", why: "Circular 230 (Treasury) and the SSTS (AICPA) overlap on errors, client estimates and return positions. Know which body sets each rule." },
    { from: "a1-1", to: "a1-2", theme: "ethics", why: "A position that falls below the required standard (without disclosure) exposes the preparer to §6694 penalties." },
    { from: "a1-2", to: "a1-3", theme: "ethics", why: "Preparer penalties are based on the fee (50% / 75%). Taxpayer penalties are based on the underpayment (20% / 75%)." },
    { from: "a1-0", to: "a1-3", theme: "ethics", why: "Practitioners represent clients through exams, Appeals and Tax Court, and contingent fees are allowed only in certain of those settings." },
    { from: "a1-4", to: "a1-0", theme: "ethics", why: "Civil liability (to clients and third parties) and IRS discipline (Circular 230) are separate exposures for the same conduct." },
    { from: "a1-3", to: "a4-0", theme: "ethics", why: "Omitting more than 25% of gross income stretches the assessment period from 3 to 6 years." }
  ]
};
