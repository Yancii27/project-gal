window.GAL_MODULES.FAR.push({
  id: "far-m1",
  title: "Conceptual Framework & PAS 1",
  subtitle: "Qualitative characteristics, elements of FS, and presentation",
  handout: [
    {
      title: "1. Objective of Financial Reporting",
      body: "To provide financial information about the reporting entity that is useful to existing and potential investors, lenders, and other creditors in making decisions about providing resources.",
      calloutType: "note",
      calloutText: "Conceptual Framework (2018): The Framework is NOT a PFRS and does not override any specific accounting standard."
    },
    {
      title: "2. Qualitative Characteristics",
      body: "• Fundamental: Relevance (predictive value, confirmatory value, materiality) and Faithful Representation (complete, neutral, free from error).\n• Enhancing: Comparability, Verifiability, Timeliness, Understandability.\n• Pervasive Constraint: Cost (benefits must justify the cost)."
    },
    {
      title: "3. Current vs. Noncurrent Classification (PAS 1)",
      body: "• Asset is CURRENT if realized/consumed in the normal operating cycle, held for trading, realized within 12 months, or unrestricted cash.\n• Liability is CURRENT if settled in the normal operating cycle, held for trading, due within 12 months, or no right at reporting date to defer settlement for at least 12 months.\n• Deferred tax assets and liabilities are ALWAYS noncurrent.",
      calloutType: "note",
      calloutText: "PAS 1 Rule: Refinancing completed AFTER reporting date is a non-adjusting event (remains Current). Deferred taxes are ALWAYS Noncurrent."
    },
    {
      title: "4. Comprehensive Income & Equity",
      body: "• OCI NOT reclassified to P/L: Revaluation surplus, remeasurements of defined benefit plans, FVOCI equity investments, own-credit risk on FVPL liabilities.\n• OCI reclassified to P/L: Foreign operation translation differences, cash flow hedges, FVOCI debt investments.",
      calloutType: "formula",
      calloutText: "Total Comprehensive Income (TCI) = Profit or Loss + Other Comprehensive Income"
    }
  ],
  flashcards: [
    { tag: "Framework", front: "What are the 2 Fundamental vs. 4 Enhancing Qualitative Characteristics?", back: "Fundamental: Relevance & Faithful Representation.\nEnhancing: Comparability, Verifiability, Timeliness, Understandability." },
    { tag: "Framework", front: "What is the ONLY underlying assumption in the 2018 Conceptual Framework?", back: "Going Concern. (If liquidation is intended, a different basis must be used and disclosed.)" },
    { tag: "PAS 1", front: "How are Deferred Tax Assets and Deferred Tax Liabilities classified?", back: "ALWAYS Noncurrent. PAS 1 prohibits classifying them as current." },
    { tag: "PAS 1", front: "If a loan is refinanced AFTER the reporting date (before FS authorization), is it Current or Noncurrent?", back: "Current Liability. It is a non-adjusting event because the entity had no right to defer at the reporting date." },
    { tag: "PAS 1", front: "Which OCI items are NEVER reclassified to Profit or Loss?", back: "Revaluation surplus, defined benefit plan remeasurements, FVOCI equity investments, and own-credit risk changes on FVPL liabilities." },
    { tag: "Formula", front: "Formula for Total Comprehensive Income (TCI)", back: "TCI = Profit or Loss + Other Comprehensive Income (OCI).\n(Dividends are excluded—they are owner transactions.)" }
  ],
  quizzes: {
    Basic: [
      { id: "far-m1-b1", q: "Under the Conceptual Framework for Financial Reporting, which are the FUNDAMENTAL qualitative characteristics?", choices: ["Relevance and faithful representation", "Comparability and verifiability", "Understandability and timeliness", "Reliability and consistency"], ans: 0, exp: "The two fundamental qualitative characteristics are Relevance and Faithful Representation." },
      { id: "far-m1-b2", q: "Which is the ONLY underlying assumption explicitly retained in the revised 2018 Conceptual Framework?", choices: ["Accrual basis", "Going concern", "Monetary unit", "Time period"], ans: 1, exp: "Going concern is the sole underlying assumption in the revised Conceptual Framework." },
      { id: "far-m1-b3", q: "Under PAS 1, how are Deferred Tax Assets and Deferred Tax Liabilities classified?", choices: ["Current if expected to reverse within 12 months", "Always current", "Always noncurrent", "Depends on the related asset"], ans: 2, exp: "PAS 1 explicitly prohibits classifying deferred tax assets or liabilities as current." },
      { id: "far-m1-b4", q: "Which of the following is NOT a component of a complete set of financial statements under PAS 1?", choices: ["Statement of Financial Position", "Statement of Changes in Equity", "Notes to Financial Statements", "Management Commentary / Board Report"], ans: 3, exp: "Management commentary is outside the scope of PFRS and is not part of a complete set of FS." }
    ],
    Medium: [
      { id: "far-m1-m1", q: "An entity has a P5,000,000 loan maturing March 31, 2027. On Jan 15, 2027 (before FS authorization), it signed a refinancing agreement extending maturity to 2030. How is it classified on Dec 31, 2026?", choices: ["Noncurrent liability", "Current liability", "Split between current and noncurrent", "Disclosed only"], ans: 1, exp: "Refinancing completed AFTER the reporting date is a non-adjusting event. It remains a Current Liability." },
      { id: "far-m1-m2", q: "Which of the following OCI items MAY be reclassified subsequently to Profit or Loss?", choices: ["Revaluation surplus on PPE", "Unrealized gain on FVOCI equity securities", "Remeasurement gain on defined benefit plan", "Unrealized gain on FVOCI debt securities"], ans: 3, exp: "Unrealized gains/losses on FVOCI debt instruments are reclassified to P/L upon derecognition." },
      { id: "far-m1-m3", q: "Entity A breached a loan covenant on Dec 31, 2026. On Dec 28, 2026, the bank granted a 15-month grace period. Classification on Dec 31, 2026?", choices: ["Current liability", "Noncurrent liability", "Current with note disclosure", "Derecognized"], ans: 1, exp: "Because the lender granted a >=12-month grace period ON OR BEFORE the reporting date, it is Noncurrent." },
      { id: "far-m1-m4", q: "When an entity presents expenses by FUNCTION, what additional disclosure is required by PAS 1?", choices: ["No additional disclosure", "Nature of expenses (depreciation, amortization, employee benefits)", "Operating vs non-operating split", "Extraordinary items"], ans: 1, exp: "PAS 1 requires disclosing the nature of expenses, including depreciation, amortization, and employee benefits." }
    ],
    Hard: [
      { id: "far-m1-h1", q: "Profit = P1,200,000; Revaluation surplus increase = P300,000; Unrealized loss on FVOCI debt = (P80,000); Cash dividends declared = P200,000. What is Total Comprehensive Income?", choices: ["P1,220,000", "P1,420,000", "P1,500,000", "P1,120,000"], ans: 1, exp: "TCI = Profit (1,200,000) + Net OCI (300,000 - 80,000) = P1,420,000. Dividends are excluded." },
      { id: "far-m1-h2", q: "Beginning Equity = P4,000,000; Profit = P900,000; OCI (net loss) = (P100,000); Share issuance = P500,000; Treasury shares acquired = P150,000; Dividends = P250,000. Ending Equity?", choices: ["P4,900,000", "P5,050,000", "P5,150,000", "P4,750,000"], ans: 0, exp: "4,000,000 + 800,000 (TCI) + 500,000 - 150,000 - 250,000 = P4,900,000." },
      { id: "far-m1-h3", q: "Cash (includes P100,000 restricted for 2029 bond retirement) = P600,000; Trade Receivables (P50,000 due in 15 months, operating cycle is 18 months) = P400,000; DTA = P120,000. Total Current Assets?", choices: ["P900,000", "P850,000", "P1,020,000", "P950,000"], ans: 0, exp: "Unrestricted Cash (500,000) + Trade Receivables (400,000, within 18-mo cycle) = P900,000. DTA is noncurrent." },
      { id: "far-m1-h4", q: "Accounts Payable = P300,000; Income Tax Payable = P120,000; DTL = P80,000; 10% Bonds Payable due in 6 months (unconditional right to roll over for 3 years) = P1,000,000. Total Current Liabilities?", choices: ["P420,000", "P500,000", "P1,420,000", "P1,500,000"], ans: 0, exp: "AP (300,000) + Income Tax Payable (120,000) = P420,000. DTL and rolled-over Bonds are noncurrent." }
    ]
  }
});
