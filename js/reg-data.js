/* REG study-sheet content for the CPA Studier mind map.
 * Structure: root -> 5 blueprint areas -> topics.
 * Each topic: summary, key (key points), example, questions [{q, a}], traps [].
 * Dollar amounts change yearly. Always check them against the AICPA blueprint
 * and its new-pronouncements policy for your testing window.
 */
window.REG_DATA = {
  title: "REG: Taxation & Regulation",
  meta: "4 hours · 72 MCQs + 8 TBSs · 50/50 scoring · 75 to pass",
  areas: [
    {
      id: "a1",
      name: "Ethics, Responsibilities & Tax Procedures",
      weight: "10–20%",
      color: "#7c5cff",
      topics: [
        {
          name: "Circular 230",
          summary: "Treasury rules for anyone who practices before the IRS: CPAs, attorneys, enrolled agents and others.",
          key: [
            "Due diligence: preparers may rely in good faith on client information but can't ignore implications or red flags.",
            "When a client has an error or omission, tell the client right away and explain the consequences. You don't have to tell the IRS.",
            "Contingent fees are banned except for (1) an IRS examination of an original return, (2) amended returns or refund claims filed within 120 days of an exam notice, and (3) interest and penalty abatement or judicial matters.",
            "Return client records when the client asks, even in a fee dispute. Your own work papers may be withheld.",
            "Conflicts of interest are allowed only with a reasonable belief you can represent each client competently, plus informed written consent within 30 days."
          ],
          example: "A client hands you last year's return prepared by someone else, and it omits $8,000 of 1099 income. You must promptly tell the client about the error and its consequences. Filing an amended return is the client's decision. You may not disclose it to the IRS without the client's consent.",
          questions: [
            { q: "Is a CPA required to notify the IRS when they discover a client's prior-year error?", a: "No. The duty is to advise the client. Notifying the IRS without consent would breach confidentiality." },
            { q: "Can a CPA keep the client's original documents until the fee is paid?", a: "No. Client records must be returned on request. Only the preparer's own work product can be held back for an unpaid fee covering that work." }
          ],
          traps: [
            "'Must notify the IRS' is almost always a wrong answer.",
            "A fee dispute never justifies withholding client-provided records.",
            "Watch which exception applies before saying a contingent fee is OK. An original return outside of an exam is never one."
          ]
        },
        {
          name: "AICPA SSTS",
          summary: "Statements on Standards for Tax Services: enforceable ethics rules for AICPA members doing tax work.",
          key: [
            "Tax return positions need a realistic possibility of being sustained. A non-frivolous position with disclosure also works where the law allows it.",
            "You may use client estimates if they're reasonable. Don't present them in a way that implies more accuracy than they have.",
            "Answer every question on a return, or have a reasonable explanation for skipping one.",
            "On finding an error, tell the client and recommend corrective action. If the client refuses to fix an error that affects the current return, consider withdrawing."
          ],
          example: "A client can't find receipts for $1,200 of office supplies but credibly estimates the amount. You may use the estimate. Don't write it as $1,197.43, because that implies false precision.",
          questions: [
            { q: "Does SSTS require the CPA to verify client documents?", a: "No. A CPA may rely in good faith on client information without examining documents, but must make reasonable inquiries when something looks wrong." },
            { q: "What should the CPA do if the client won't correct a prior-year error that carries into the current return?", a: "Consider withdrawing from the engagement. Do not tell the IRS without consent." }
          ],
          traps: [
            "SSTS sets a higher bar (realistic possibility) than 'not frivolous.' Disclosure only rescues non-frivolous positions.",
            "Mixing up the SSTS and Circular 230 rules. They overlap, but they come from different bodies: the AICPA vs. Treasury."
          ]
        },
        {
          name: "Preparer penalties",
          summary: "Penalties under IRC §6694 and related sections that hit the preparer, not the taxpayer.",
          key: [
            "Unreasonable position (§6694(a)): greater of $1,000 or 50% of the fee for that return.",
            "Willful or reckless conduct (§6694(b)): greater of $5,000 or 75% of the fee.",
            "Failure to sign, give the client a copy, or include a PTIN brings smaller per-return penalties.",
            "§7216: disclosing or using taxpayer information without consent is a criminal misdemeanor.",
            "Endorsing or negotiating a client's refund check is prohibited."
          ],
          example: "A preparer takes an aggressive, undisclosed position without substantial authority on a return billed at $3,000. The penalty is max($1,000, 50% × $3,000) = $1,500.",
          questions: [
            { q: "What's the penalty for an unreasonable position when the fee was $1,600?", a: "max($1,000, $800) = $1,000." },
            { q: "Can a preparer use client data to market non-tax services?", a: "Only with the client's written consent. Without it, §7216 is violated." }
          ],
          traps: [
            "Forgetting the 'greater of' language and just taking 50% of the fee.",
            "Mixing up the preparer's penalty with the taxpayer's 20% accuracy-related penalty."
          ]
        },
        {
          name: "Taxpayer procedures & penalties",
          summary: "Statutes of limitations, refunds, audits, appeals and taxpayer penalties.",
          key: [
            "Assessment SOL is 3 years from the later of the due date or the filing date. It's 6 years if gross income is understated by more than 25%. There's no limit for fraud or a non-filed return.",
            "Refund claim: later of 3 years from filing or 2 years from payment.",
            "Failure to file: 5% per month, capped at 25%. Failure to pay: 0.5% per month, capped at 25%. When both apply in a month, the combined rate is 5%.",
            "Accuracy-related penalty: 20% of the underpayment. Civil fraud: 75%.",
            "Appeals path: exam → 30-day letter → Appeals → 90-day letter (statutory notice of deficiency) → Tax Court."
          ],
          example: "A return due April 15 is filed early on February 1. The 3-year SOL still runs from April 15, because early returns are treated as filed on the due date.",
          questions: [
            { q: "Which court can a taxpayer use without paying the tax first?", a: "Tax Court. District Court and the Court of Federal Claims require paying first and suing for a refund." },
            { q: "When does the 6-year SOL apply?", a: "When omitted gross income exceeds 25% of the gross income reported on the return." }
          ],
          traps: [
            "An early-filed return is deemed filed on the due date, so the SOL doesn't start early.",
            "In a month where both failure-to-file and failure-to-pay apply, the combined rate is 5%, not 5.5%.",
            "The 90-day letter gives 90 days to petition Tax Court. The 30-day letter is for requesting Appeals."
          ]
        },
        {
          name: "CPA legal liability",
          summary: "Common-law and statutory liability to clients and third parties.",
          key: [
            "To clients: breach of contract, negligence, fraud.",
            "To third parties, three approaches: Ultramares (privity, the narrowest), Restatement (foreseen users, the majority view) and reasonably foreseeable users (the broadest).",
            "Securities Act of 1933 §11: plaintiffs only prove a material misstatement in the registration statement and a loss. They don't need to prove reliance or scienter. The CPA's defense is due diligence.",
            "Securities Exchange Act of 1934 §10(b)/Rule 10b-5: plaintiffs must prove scienter (intent or recklessness), reliance and damages.",
            "Work papers belong to the CPA, but they're confidential."
          ],
          example: "A bank the CPA knew would receive the audited statements relies on them and loses money because of the CPA's negligence. Under the Restatement (majority) approach, the bank can recover as a foreseen user.",
          questions: [
            { q: "Under §11 of the 1933 Act, must the plaintiff prove reliance?", a: "No. The plaintiff proves only a material misstatement or omission and damages. The burden then shifts to the CPA to show due diligence." },
            { q: "What must a 10b-5 plaintiff prove that a §11 plaintiff need not?", a: "Scienter and reliance." }
          ],
          traps: [
            "Mixing up the burdens under the '33 Act and the '34 Act. Under §11 it's easy for the plaintiff and the burden shifts to the CPA.",
            "Ordinary negligence doesn't satisfy scienter. Gross negligence or recklessness can."
          ]
        }
      ]
    },
    {
      id: "a2",
      name: "Business Law",
      weight: "15–25%",
      color: "#00a6a6",
      topics: [
        {
          name: "Agency",
          summary: "How agents bind principals, and the duties each owes the other.",
          key: [
            "Actual authority (express or implied) comes from what the principal tells the agent.",
            "Apparent authority comes from what the principal tells or shows the third party.",
            "Ratification must cover the whole contract, and the principal must know all the material facts.",
            "Agent's duties: loyalty, obedience, reasonable care, accounting. Principal's duties: compensation, reimbursement, indemnification.",
            "Termination by act of the parties requires notice to third parties to cut off apparent authority. Termination by operation of law (death, insanity, bankruptcy) does not."
          ],
          example: "Ann fires her purchasing agent but doesn't tell the long-time supplier. The agent places one more order. Ann is bound through apparent authority because the supplier never got notice.",
          questions: [
            { q: "If the principal dies, is the agent's later contract binding?", a: "No. Death terminates authority by operation of law immediately, even if the third party doesn't know." },
            { q: "Who is liable when an agent acts for an undisclosed principal?", a: "Both the agent and the principal. Once the principal is revealed, the third party may elect which one to hold liable." }
          ],
          traps: [
            "Apparent authority depends on the principal's conduct toward the third party, not on anything the agent says.",
            "Operation-of-law termination needs no notice. Termination by act of the parties does."
          ]
        },
        {
          name: "Contracts",
          summary: "Formation, defenses and remedies under the common law and UCC Article 2.",
          key: [
            "Common law governs services and real estate. UCC Article 2 governs sales of goods.",
            "Mailbox rule: an acceptance is effective when dispatched. A rejection or revocation is effective when received.",
            "Common law requires the acceptance to mirror the offer. Under UCC §2-207, between merchants, additional terms become part of the contract unless they're material or someone objects.",
            "Statute of frauds (MY LEGS): marriage, contracts not performable within 1 year, land, executor promises, sale of goods of $500 or more, and suretyship.",
            "A firm offer (UCC) is a signed, written offer by a merchant. It's irrevocable without consideration for the stated time, up to 3 months."
          ],
          example: "On March 1, Buyer mails an acceptance. On March 2, Seller's revocation arrives. The contract formed on March 1, because the acceptance was effective on dispatch.",
          questions: [
            { q: "Is a merchant's oral promise to keep an offer open 30 days enforceable?", a: "No. A firm offer must be written and signed. An oral promise needs consideration, as an option contract." },
            { q: "Does a contract to sell land for $400 need a writing?", a: "Yes. Every land contract falls under the statute of frauds. The $500 threshold only applies to goods." }
          ],
          traps: [
            "The $500 threshold is for goods only. Land and suretyship need a writing at any dollar amount.",
            "Past consideration is not consideration.",
            "A firm offer is limited to 3 months even if the offer says 6."
          ]
        },
        {
          name: "Secured transactions",
          summary: "UCC Article 9: attachment, perfection and priority among creditors.",
          key: [
            "Attachment requires value given, the debtor having rights in the collateral, and an authenticated security agreement (or the creditor's possession).",
            "Perfection methods: filing a financing statement, possession, control, or automatic perfection.",
            "A PMSI in consumer goods is perfected automatically on attachment.",
            "Priority usually goes to the first to file or perfect.",
            "A PMSI in inventory gets priority if perfected and notice is given before the debtor takes possession. For other goods, the creditor has 20 days to perfect."
          ],
          example: "A store sells a TV on credit to a consumer and takes a security interest. The PMSI in consumer goods is perfected automatically, with no filing needed. But a good-faith buyer for personal use who buys from the consumer takes free of it unless the store filed.",
          questions: [
            { q: "Two creditors attach security interests in the same equipment, but only the second one filed. Who wins?", a: "The second creditor. A perfected interest beats an unperfected one." },
            { q: "Does a buyer in the ordinary course take free of a perfected security interest in the seller's inventory?", a: "Yes, even if the buyer knows about the security interest." }
          ],
          traps: [
            "Attachment is not perfection. You need attachment before you can perfect.",
            "Automatic perfection for a PMSI applies only to consumer goods, not equipment or inventory."
          ]
        },
        {
          name: "Bankruptcy",
          summary: "Chapter 7 liquidation, Chapter 11 reorganization, Chapter 13 individual repayment.",
          key: [
            "Involuntary petition: with 12 or more creditors, it takes 3 creditors with combined unsecured claims of at least the statutory minimum. With fewer than 12 creditors, one creditor can file.",
            "Preferential transfers can be voided if they were made within 90 days before the petition (1 year for insiders) on an existing debt while the debtor was insolvent.",
            "The automatic stay halts most collection actions once the petition is filed.",
            "Priority order runs: secured creditors (up to their collateral), then priority unsecured claims (domestic support, administrative expenses, wages within limits, certain taxes), then general unsecured creditors.",
            "Common non-dischargeable debts: most taxes from the last 3 years, child support and alimony, most student loans, debts from fraud, and debts the debtor left off the schedules."
          ],
          example: "60 days before filing, an insolvent debtor pays $5,000 on a 6-month-old trade debt to an unrelated supplier. The trustee can recover it as a preference. If the payment had been made 100 days before filing, it would be safe, because the supplier isn't an insider.",
          questions: [
            { q: "Can Chapter 7 be filed involuntarily against a farmer or a nonprofit?", a: "No. Involuntary petitions can't be filed against farmers or charitable nonprofits." },
            { q: "Is a payment for goods delivered at the same time (a contemporaneous exchange) a preference?", a: "No. It wasn't on an existing (antecedent) debt." }
          ],
          traps: [
            "The look-back is 90 days for ordinary creditors and 1 year for insiders.",
            "Being solvent at the time of the transfer defeats a preference claim. Insolvency is presumed during the 90 days, but the presumption can be rebutted."
          ]
        },
        {
          name: "Suretyship & business structures",
          summary: "Guarantor rights, plus liability under the different entity forms.",
          key: [
            "A surety is primarily liable. The creditor can go straight to the surety without suing the debtor first. A guarantor of collection is secondarily liable.",
            "A surety's rights: exoneration, subrogation, reimbursement and contribution from co-sureties.",
            "A surety is released by a material change to the contract without its consent, by the creditor's release of the debtor, or by tender of performance.",
            "A surety is NOT released by the debtor's death, bankruptcy or incapacity.",
            "Liability by form: general partners are personally liable. Limited partners and LLC members are generally liable only up to their investment. Corporate shareholders are protected unless the veil is pierced."
          ],
          example: "Bank lends $90k to Debtor, with Sam and Lee as co-sureties guaranteeing $60k and $30k. Sam pays the whole $90k. Sam can seek $30k in contribution from Lee, matching Lee's pro-rata share (30/90).",
          questions: [
            { q: "Does the debtor's bankruptcy release the surety?", a: "No. Protecting the creditor against that risk is the whole point of a surety." },
            { q: "Co-surety contribution is calculated how?", a: "In proportion to each surety's maximum liability, not equally." }
          ],
          traps: [
            "Debtor personal defenses (incapacity, bankruptcy) don't help the surety. Contract defenses (fraud by the creditor, a material change) do.",
            "Co-sureties pay pro rata by their limits, not 50/50."
          ]
        }
      ]
    },
    {
      id: "a3",
      name: "Property Transactions",
      weight: "5–15%",
      color: "#e8833a",
      topics: [
        {
          name: "Basis rules",
          summary: "Starting basis depends on how the property was acquired.",
          key: [
            "Purchased property: cost plus acquisition costs.",
            "Gifted property, if FMV at the gift date is at least the donor's basis: carryover basis.",
            "Gifted property, if FMV at the gift date is below the donor's basis: the dual basis rule. Use the donor's basis to figure a gain and FMV to figure a loss. A sale in between gives no gain or loss.",
            "Inherited property: FMV at the date of death (or the alternate valuation date). The holding period is always long-term.",
            "Adjusted basis = basis + improvements − depreciation − casualty losses."
          ],
          example: "Mom gives you stock with a basis of $10,000 and an FMV of $7,000. If you sell for $12,000, the gain is $2,000 (using $10,000). If you sell for $6,000, the loss is $1,000 (using $7,000). If you sell for $8,000, there's no gain or loss.",
          questions: [
            { q: "What's the holding period for inherited property sold 2 months after death?", a: "Long-term, always, no matter how long it was actually held." },
            { q: "What's the basis of property received from a spouse in a divorce?", a: "Carryover basis. §1041 treats it as a gift, with no gain or loss." }
          ],
          traps: [
            "Using the donor's basis for a loss when FMV was lower at the gift date.",
            "The 'no gain, no loss' zone in dual-basis questions.",
            "Inherited property is long-term even when held for one day."
          ]
        },
        {
          name: "Capital gains & losses",
          summary: "Character, holding period, netting and loss limits.",
          key: [
            "Long-term means held more than 1 year.",
            "Net capital losses offset up to $3,000 of ordinary income per year ($1,500 if married filing separately). Individuals carry the rest forward indefinitely and keep its character.",
            "C corporations can't deduct net capital losses against ordinary income. They carry them back 3 years and forward 5, treated as short-term.",
            "Collectibles are taxed at up to 28%. Unrecaptured §1250 gain is taxed at up to 25%.",
            "Capital assets exclude inventory, depreciable business property, receivables, and a creator's own copyrights."
          ],
          example: "An individual has a $9,000 net long-term capital loss and $50,000 of wages. They deduct $3,000 this year and carry $6,000 forward as a long-term loss.",
          questions: [
            { q: "Is business equipment held 3 years a capital asset?", a: "No. It's §1231 property: depreciable property used in a business." },
            { q: "Can a C corporation deduct a net capital loss against operating income?", a: "No. It can only offset capital gains, using the 3-year carryback and 5-year carryforward." }
          ],
          traps: [
            "Applying the individual $3,000 rule to a C corporation.",
            "Treating 'more than one year' as 'one year or more.' Exactly 1 year is short-term."
          ]
        },
        {
          name: "§1231 / §1245 / §1250",
          summary: "Business property gets the best of both worlds: ordinary losses and capital gains, subject to recapture.",
          key: [
            "§1231 property: depreciable or real property used in a business and held more than 1 year.",
            "A net §1231 gain is treated as a long-term capital gain. A net §1231 loss is ordinary.",
            "Look-back rule: net §1231 gains are taxed as ordinary to the extent of net §1231 losses from the prior 5 years.",
            "§1245 (personal property): gain is ordinary up to all the depreciation taken.",
            "§1250 (real property): for individuals, the straight-line depreciation is 'unrecaptured' and taxed at up to 25%. Corporations recapture 20% of the lesser of the depreciation or the gain under §291."
          ],
          example: "A machine cost $50,000, has $30,000 of accumulated depreciation (basis $20,000) and sells for $60,000. The total gain is $40,000. $30,000 is §1245 ordinary income, and $10,000 is §1231 gain.",
          questions: [
            { q: "A machine is sold at a loss after 3 years. What's the character of the loss?", a: "Ordinary, as a §1231 loss, assuming there are no other §1231 gains to net against it." },
            { q: "Does §1245 recapture apply when the asset sells for less than its original cost?", a: "Yes. The recapture is the lesser of the depreciation taken or the gain." }
          ],
          traps: [
            "Recapture can't exceed the gain, and it can't exceed the depreciation taken.",
            "Forgetting the 5-year look-back for prior §1231 losses."
          ]
        },
        {
          name: "Nonrecognition transactions",
          summary: "Like-kind exchanges, involuntary conversions, home-sale exclusion, wash sales and related parties.",
          key: [
            "§1031: real property held for business or investment only. Boot received is taxed up to the realized gain. Identify the replacement within 45 days and close within 180 days.",
            "§1033 involuntary conversion: replace within 2 years (3 years for condemned business real property). The gain is recognized only to the extent the proceeds aren't reinvested.",
            "§121 home sale: exclude $250,000 ($500,000 married filing jointly) if owned and used as the main home for 2 of the last 5 years.",
            "Wash sale: a loss is disallowed if substantially identical stock is bought within 30 days before or after the sale. The disallowed loss is added to the basis of the new shares.",
            "§267: losses on sales to related parties are disallowed. The buyer can later use the disallowed loss to reduce its own gain."
          ],
          example: "Land with a basis of $100k is swapped for land worth $150k plus $20k cash. The realized gain is $70k, and the recognized gain is $20k (the boot). The new land's basis is $100k + $20k − $20k = $100k.",
          questions: [
            { q: "Does a swap of equipment for equipment qualify under §1031?", a: "No. Since 2018, only real property qualifies." },
            { q: "Under §267, are siblings related parties? What about cousins?", a: "Siblings, yes. Cousins, no. Related parties also include ancestors, descendants, spouses, and entities owned more than 50%." }
          ],
          traps: [
            "The recognized gain is the lesser of the boot or the realized gain.",
            "Debt relief counts as boot received.",
            "Gains on related-party sales are recognized. Only losses are disallowed."
          ]
        },
        {
          name: "Gift & estate basics",
          summary: "Transfer taxes: annual exclusion, unlimited marital deduction, unified credit.",
          key: [
            "The annual exclusion applies per donee and only to present-interest gifts.",
            "Gift splitting lets married couples double the exclusion. They must consent on Form 709.",
            "Unlimited marital and charitable deductions apply.",
            "Tuition or medical bills paid directly to the provider are excluded without limit.",
            "The gross estate includes the decedent's share of jointly held property, life insurance the decedent owned, and revocable trusts."
          ],
          example: "A grandparent pays $40,000 of a grandchild's tuition directly to the university. It's fully excluded and doesn't use the annual exclusion.",
          questions: [
            { q: "Does a gift to a trust that the beneficiary can't access until age 30 qualify for the annual exclusion?", a: "No. It's a future interest, unless there's a Crummey power or §2503(c) trust structure." },
            { q: "Who pays the gift tax?", a: "Generally the donor." }
          ],
          traps: [
            "Tuition paid to the student (not to the school) is NOT excluded under the unlimited rule.",
            "Future-interest gifts get no annual exclusion. A Form 709 is required even when no tax is owed."
          ]
        }
      ]
    },
    {
      id: "a4",
      name: "Taxation of Individuals",
      weight: "22–32%",
      color: "#2f80ed",
      topics: [
        {
          name: "Gross income",
          summary: "All income from whatever source, unless specifically excluded.",
          key: [
            "Included: wages, interest, dividends, alimony under pre-2019 decrees, gambling winnings, prizes, unemployment, illegal income, and forgiven debt (unless an exception applies).",
            "Excluded: gifts and inheritances, life-insurance death benefits, municipal-bond interest, child support, workers' compensation, and personal-injury physical damages.",
            "Social Security: 0%, up to 50%, or up to 85% is taxable, depending on provisional income.",
            "Constructive receipt: income credited or made available is taxable even if it isn't collected.",
            "Employer fringe benefits that are excluded: health insurance, group term life up to $50,000 of coverage, de minimis benefits, and qualified transportation within limits."
          ],
          example: "A taxpayer receives a $1,000 bonus check on December 31 but deposits it January 3. It's taxable in the year of receipt, under constructive receipt.",
          questions: [
            { q: "Is alimony under a 2020 divorce decree taxable to the recipient?", a: "No. For agreements after 2018, alimony isn't deductible by the payer or taxable to the recipient." },
            { q: "Are punitive damages from a physical-injury lawsuit taxable?", a: "Yes. Punitive damages are always taxable. Only compensatory physical-injury damages are excluded." }
          ],
          traps: [
            "The date of the divorce decree decides whether alimony is taxable.",
            "Punitive damages and interest on an award are taxable even in a physical-injury case.",
            "Emotional-distress damages are taxable unless they arise from a physical injury."
          ]
        },
        {
          name: "Adjustments (above the line)",
          summary: "Deductions for AGI. They're available whether you itemize or not.",
          key: [
            "Half of self-employment tax.",
            "HSA contributions (by the individual), traditional IRA contributions within the limits and phase-outs, and self-employed retirement plans.",
            "Self-employed health insurance.",
            "Student loan interest, up to $2,500, with a phase-out.",
            "Educator expenses (small cap), early-withdrawal penalties on savings, and pre-2019 alimony paid."
          ],
          example: "A sole proprietor has $100k of Schedule C profit. SE tax is about $14,130, so the half-SE-tax adjustment of about $7,065 reduces AGI.",
          questions: [
            { q: "Can a taxpayer who takes the standard deduction still deduct student loan interest?", a: "Yes. It's an adjustment for AGI, not an itemized deduction." },
            { q: "Is self-employed health insurance a Schedule C expense?", a: "No. It's an above-the-line adjustment on Schedule 1, limited to self-employment earnings." }
          ],
          traps: [
            "Putting above-the-line items on Schedule A.",
            "SE tax is calculated on 92.35% of net self-employment earnings, not 100%."
          ]
        },
        {
          name: "Itemized vs. standard deduction",
          summary: "Taxpayers claim the larger of their itemized deductions or the standard deduction.",
          key: [
            "Medical: only the amount above 7.5% of AGI.",
            "State and local taxes (SALT): capped. The OBBBA raised the cap starting in 2025, with a phase-down at high income. Check the figure for your testing window.",
            "Mortgage interest: acquisition debt up to $750,000 (older loans grandfathered at $1M). Home-equity interest is deductible only if the money went toward buying or improving the home.",
            "Charitable: cash to public charities up to 60% of AGI; capital-gain property generally 30%. The excess carries forward 5 years.",
            "Miscellaneous 2%-floor deductions (such as unreimbursed employee expenses) aren't allowed for individuals."
          ],
          example: "AGI is $80,000 and medical bills are $9,000. The deductible amount is $9,000 − (7.5% × $80,000) = $9,000 − $6,000 = $3,000.",
          questions: [
            { q: "Are unreimbursed employee business expenses deductible on Schedule A?", a: "No. They're suspended under current law. A few groups have exceptions, such as reservists and qualified performing artists." },
            { q: "What's the deduction for donating appreciated stock held 3 years?", a: "Fair market value, generally limited to 30% of AGI for gifts to public charities." }
          ],
          traps: [
            "Forgetting to subtract the 7.5%-of-AGI floor from medical expenses.",
            "Deducting home-equity interest used for a car or vacation.",
            "Dollar caps and standard-deduction amounts change every year. Read the figures the question gives you."
          ]
        },
        {
          name: "Filing status & dependents",
          summary: "Status sets your rate brackets. Dependents unlock credits.",
          key: [
            "Marital status is set on the last day of the year. If a spouse died, a joint return is still allowed for that year.",
            "Qualifying surviving spouse: the 2 years after the spouse's death, with a dependent child living at home.",
            "Head of household: unmarried, paying more than half the cost of a home where a qualifying person lives for more than half the year. A dependent parent can live elsewhere.",
            "Qualifying child: relationship, age (under 19, or under 24 if a student, or any age if disabled), residency for more than half the year, support (the child doesn't provide more than half), and joint-return tests.",
            "Qualifying relative: not a qualifying child, gross income under the limit, the taxpayer provides more than half of support, and either a relationship or living with the taxpayer all year."
          ],
          example: "A widower's wife died in 2025, and his 8-year-old lives with him. He files married filing jointly for 2025 and as qualifying surviving spouse for 2026 and 2027.",
          questions: [
            { q: "Can a taxpayer file head of household if her dependent mother lives in a nursing home the taxpayer pays for?", a: "Yes. A dependent parent doesn't have to live with the taxpayer." },
            { q: "Does a 20-year-old full-time student who earns $15,000 count as a qualifying child?", a: "Yes, if the other tests are met. The qualifying child tests have no gross income limit. The student must not provide more than half of their own support." }
          ],
          traps: [
            "The year of death is married filing jointly, not qualifying surviving spouse.",
            "The gross income test applies to qualifying relatives, NOT qualifying children.",
            "A qualifying child fails the support test only when the child provides more than half of their own support. A qualifying relative requires the taxpayer to provide more than half."
          ]
        },
        {
          name: "Credits",
          summary: "Dollar-for-dollar reductions of tax. Know which are refundable.",
          key: [
            "Child Tax Credit: per qualifying child under 17, partly refundable.",
            "American Opportunity Tax Credit (AOTC): first 4 years of college, up to $2,500 per student. 40% is refundable.",
            "Lifetime Learning Credit: 20% of up to $10,000 per return. Nonrefundable.",
            "Earned Income Credit: refundable. Investment income must be under a limit.",
            "Child and dependent care credit: a percentage of qualifying expenses (up to $3,000 for one person, $6,000 for two or more). Nonrefundable."
          ],
          example: "A student with $4,000 of qualified tuition gets an AOTC of 100% × $2,000 + 25% × $2,000 = $2,500. Up to $1,000 of that is refundable.",
          questions: [
            { q: "Can the AOTC and the Lifetime Learning Credit be claimed for the same student in the same year?", a: "No. Pick one per student per year. You can claim different credits for different students." },
            { q: "Which education credit is available for graduate school?", a: "The Lifetime Learning Credit. The AOTC covers only the first 4 years of post-secondary education." }
          ],
          traps: [
            "Refundable vs. nonrefundable is the most common trap.",
            "AOTC is per student. The Lifetime Learning Credit is per return."
          ]
        },
        {
          name: "Passive activity & at-risk",
          summary: "Ordering of loss limits: basis → at-risk → passive.",
          key: [
            "Passive losses offset only passive income. Unused losses are suspended and freed up when the activity is fully disposed of.",
            "Rental real estate with active participation gets up to $25,000 of losses against non-passive income. The allowance phases out between $100,000 and $150,000 of modified AGI.",
            "A real estate professional (more than 750 hours and more than half of personal services) treats rental activity as non-passive.",
            "At-risk amount = cash + adjusted basis of property contributed + recourse debt (and qualified nonrecourse real estate debt)."
          ],
          example: "MAGI is $120,000, and the rental loss (with active participation) is $30,000. The allowance is $25,000 − 50% × ($120,000 − $100,000) = $15,000 deductible. $15,000 is suspended.",
          questions: [
            { q: "Is a limited partner's share of losses passive?", a: "Generally yes. Limited partners usually can't materially participate." },
            { q: "When are suspended passive losses fully deductible?", a: "On a fully taxable disposition of the entire interest to an unrelated party." }
          ],
          traps: [
            "Applying the loss limits out of order.",
            "The $25,000 allowance phases out at 50 cents per dollar over $100,000.",
            "Active participation (the $25k rule) is not the same as material participation."
          ]
        }
      ]
    },
    {
      id: "a5",
      name: "Taxation of Entities",
      weight: "23–33%",
      color: "#d64570",
      topics: [
        {
          name: "C corporations",
          summary: "21% flat rate, plus book-tax reconciliation on Schedule M-1/M-3.",
          key: [
            "Dividends-received deduction (DRD) depends on ownership: under 20% → 50%, 20% to under 80% → 65%, 80% or more → 100%. It's limited by taxable income unless the corporation has an NOL.",
            "Charitable contributions are limited to 10% of taxable income before the charitable deduction, the DRD, NOL carrybacks and capital-loss carrybacks. The excess carries forward 5 years. Starting in 2026, the OBBBA also adds a 1%-of-taxable-income floor.",
            "NOLs arising after 2020 carry forward indefinitely, with no carryback, and offset at most 80% of taxable income.",
            "Nondeductible: federal income tax, fines and penalties, life-insurance premiums when the corporation is the beneficiary, and 50% of business meals.",
            "Organizational and start-up costs: deduct up to $5,000 of each immediately, reduced dollar-for-dollar when costs exceed $50,000. Amortize the rest over 180 months."
          ],
          example: "Book income is $500,000, which includes $20,000 of federal income tax expense, $5,000 of municipal interest and a $3,000 fine. Taxable income starts at $500,000 + $20,000 − $5,000 + $3,000 = $518,000, before the DRD and other items.",
          questions: [
            { q: "A corporation owns 25% of the payer and gets $100,000 of dividends. What's the DRD?", a: "65% × $100,000 = $65,000, subject to the taxable-income limit." },
            { q: "On an M-1, is muni interest added back or subtracted?", a: "Subtracted. It's in book income but not in taxable income." }
          ],
          traps: [
            "The DRD taxable-income limit doesn't apply if taking the full DRD creates or increases an NOL.",
            "The 10% charitable limit base is figured before the DRD.",
            "Accrual-basis corporations can deduct a contribution authorized in the current year if it's paid within 3½ months after year-end."
          ]
        },
        {
          name: "Corporate formation & distributions",
          summary: "§351 tax-free formation, E&P, and the order in which distributions are taxed.",
          key: [
            "§351: transferors must control 80% or more right after the exchange. Shareholders recognize gain to the extent of boot received.",
            "Shareholder's stock basis = basis of property contributed + gain recognized − boot received − liabilities assumed by the corporation.",
            "Distributions are dividends to the extent of current E&P first, then accumulated E&P. Next comes a tax-free return of basis, and any amount beyond that is capital gain.",
            "When a corporation distributes appreciated property, it recognizes gain as if it had sold the property. It can't recognize a loss on a non-liquidating distribution.",
            "Services exchanged for stock don't count toward the 80% control test, and they're taxable."
          ],
          example: "Shareholder A has a $5,000 basis in stock. Current E&P is $3,000, and the distribution is $10,000. That's a $3,000 dividend, a $5,000 return of basis and a $2,000 capital gain.",
          questions: [
            { q: "Is a contributor of services alone counted in the §351 control group?", a: "No. Stock received only for services is ordinary income and doesn't count toward 80%." },
            { q: "What happens when liabilities assumed exceed basis?", a: "The excess is recognized as gain under §357(c)." }
          ],
          traps: [
            "Current E&P is used first, even when accumulated E&P is negative.",
            "There's no loss recognition on a non-liquidating property distribution."
          ]
        },
        {
          name: "S corporations",
          summary: "Pass-through corporation. Watch eligibility, shareholder basis and entity-level taxes.",
          key: [
            "Eligibility: a domestic corporation, 100 or fewer shareholders (family members count as one), only eligible shareholders (individuals, estates, certain trusts; no corporations, partnerships or nonresident aliens), and one class of stock. Differences in voting rights are allowed.",
            "Election: by the 15th day of the 3rd month of the year to take effect that year, with consent from all shareholders.",
            "Shareholder basis goes up by income and down by distributions, then losses. It does NOT include entity debt (unlike a partnership), only direct loans from the shareholder.",
            "Built-in gains tax applies if the corporation converted from a C corporation and sells assets within 5 years.",
            "Reasonable compensation is required for shareholder-employees. Shareholders owning more than 2% treat fringe benefits as wages."
          ],
          example: "Basis is $10,000 at the start of the year. Ordinary income is $4,000, the distribution is $6,000 and the loss is $9,000. Basis order: $10,000 + $4,000 − $6,000 = $8,000. Only $8,000 of the loss is deductible, and $1,000 is suspended.",
          questions: [
            { q: "Does differing voting rights create a second class of stock?", a: "No. Only differences in distribution or liquidation rights do." },
            { q: "Does an S corporation shareholder's basis include a bank loan to the S corporation?", a: "No. Only loans the shareholder personally makes to the corporation create debt basis." }
          ],
          traps: [
            "Including entity-level debt in S corporation basis (that's the partnership rule).",
            "Ordering: basis is reduced by distributions before losses.",
            "An LLC or partnership as a shareholder ends S status."
          ]
        },
        {
          name: "Partnerships",
          summary: "Pass-through entity. Outside basis includes your share of the partnership's liabilities.",
          key: [
            "§721: contributing property for a partnership interest is tax-free. The contribution keeps its carryover basis, and the partner's holding period tacks on.",
            "Outside basis = cash + adjusted basis of property contributed + share of partnership liabilities − liabilities the partnership assumed from the partner.",
            "Guaranteed payments are ordinary income to the partner and deductible by the partnership. They're subject to SE tax.",
            "Non-liquidating distributions: no gain unless cash exceeds outside basis. Property takes the lesser of its inside basis or the remaining outside basis.",
            "Schedule K-1 items are separately stated (capital gains, §179, charitable contributions, etc.)."
          ],
          example: "A partner contributes land with a $40k basis, $100k FMV and a $30k mortgage, for a 25% interest. Outside basis = $40k − $30k + 25% × $30k = $17,500. No gain, because liability relief ($22.5k net) doesn't exceed basis.",
          questions: [
            { q: "Does a partner recognize gain on a non-liquidating distribution of property worth more than outside basis?", a: "No. The property's basis is just limited to the outside basis. Gain arises only when cash exceeds basis." },
            { q: "Are guaranteed payments included in the partner's distributive share for basis?", a: "No. They're taxed to the partner as ordinary income, like a salary, separately from the distributive share, and they generally leave outside basis unchanged." }
          ],
          traps: [
            "Forgetting that reduced liabilities count as a deemed cash distribution.",
            "Applying the S corporation basis rule (no entity debt) to a partnership.",
            "Contributing services for a capital interest is taxable."
          ]
        },
        {
          name: "Tax-exempt organizations",
          summary: "§501(c)(3) and others: filing requirements and unrelated business income.",
          key: [
            "Form 990 is filed by the 15th day of the 5th month after year-end. Small organizations file a 990-N or 990-EZ. Churches are exempt from filing.",
            "Unrelated business income tax (UBIT) applies to a regularly carried-on trade or business that isn't substantially related to the exempt purpose. Gross UBI of $1,000 or more requires Form 990-T.",
            "UBIT exceptions: volunteer labor, donated goods, convenience of members, passive income (dividends, interest, royalties, most rents), and bingo where legal.",
            "A private foundation pays excise taxes on net investment income and has to distribute a minimum amount."
          ],
          example: "A museum's gift shop sells art-related prints (related, so no UBIT) and also runs a parking lot open to the public every day (unrelated, so subject to UBIT).",
          questions: [
            { q: "Is rent from leasing a building subject to UBIT?", a: "Generally no, because rent is passive. It is subject to UBIT if the property is debt-financed, or if the rent is based on the tenant's income." },
            { q: "Can a 501(c)(3) engage in some lobbying?", a: "Yes, as long as it's not a substantial part of its activities. Political campaign activity is banned." }
          ],
          traps: [
            "Volunteer-run businesses are excluded from UBIT.",
            "Exempt from income tax does NOT mean exempt from filing."
          ]
        }
      ]
    }
  ],
  // Cross-cutting high-frequency traps shown on the root node.
  rootTraps: [
    "Read the last sentence of the question first. 'Taxable income' and 'AGI' have different answers.",
    "Check who is asking: an individual, a C corporation, an S corporation or a partnership. Many rules flip depending on the entity.",
    "'Greater of' and 'lesser of' language, especially in penalties, recapture and basis.",
    "Year-specific dollar amounts. Use the figures the question gives you over the ones you memorized.",
    "Refundable vs. nonrefundable credits.",
    "Cash vs. accrual timing, including constructive receipt and the 3½-month rule for accrual-basis corporate contributions."
  ]
};
