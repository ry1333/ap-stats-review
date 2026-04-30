import type { Flashcard } from "@/lib/types";

export const FLASHCARDS: Flashcard[] = [
  // ───────────── Unit 1 — One-Variable Data
  { id: "fc1-1", unit: 1, kind: "interpret", front: "How do you describe a distribution?", back: "S O C S — Shape, Outliers, Center, Spread. Always in context." },
  { id: "fc1-2", unit: 1, kind: "trap", front: "Mean vs median when data is right-skewed?", back: "Mean > median. The long upper tail pulls the mean up. Median is resistant; mean is not." },
  { id: "fc1-3", unit: 1, kind: "formula", front: "z-score formula", back: "z = (x − μ) / σ.  How many SDs above (+) or below (−) the mean a value is." },
  { id: "fc1-4", unit: 1, kind: "term", front: "Empirical rule (68-95-99.7)", back: "For normal distributions: ~68% within ±1 SD, ~95% within ±2 SD, ~99.7% within ±3 SD." },
  { id: "fc1-5", unit: 1, kind: "formula", front: "1.5·IQR outlier rule", back: "Outlier if x < Q1 − 1.5·IQR  OR  x > Q3 + 1.5·IQR." },
  { id: "fc1-6", unit: 1, kind: "term", front: "Resistant statistics", back: "Median, IQR, and quartiles are resistant to outliers. Mean, SD, and range are NOT." },
  { id: "fc1-7", unit: 1, kind: "formula", front: "Standard deviation vs variance", back: "Variance = SD².  SD has the same units as the data; variance has units squared." },
  { id: "fc1-8", unit: 1, kind: "interpret", front: "Interpret SD in context", back: "“On average, [variable] differs from the mean by about [SD] [units].”" },
  { id: "fc1-9", unit: 1, kind: "trap", front: "Histogram vs bar chart?", back: "Histogram = quantitative data, bars touch.  Bar chart = categorical data, bars apart." },

  // ───────────── Unit 2 — Two-Variable Data
  { id: "fc2-1", unit: 2, kind: "formula", front: "Slope of LSRL", back: "b = r · (s_y / s_x).  Predicted change in y per 1-unit increase in x." },
  { id: "fc2-2", unit: 2, kind: "interpret", front: "Interpret slope in context", back: "“For each additional [x unit], the predicted [y] increases (or decreases) by [b] [y units].” NEVER causal." },
  { id: "fc2-3", unit: 2, kind: "interpret", front: "What is r²?", back: "Proportion of variation in y explained by the linear regression on x. Always 0 ≤ r² ≤ 1." },
  { id: "fc2-4", unit: 2, kind: "term", front: "Range of correlation r", back: "−1 ≤ r ≤ +1. Unitless. Sign = direction, magnitude = strength of LINEAR association." },
  { id: "fc2-5", unit: 2, kind: "interpret", front: "Reading a residual plot", back: "Random scatter = linear model is good.  Curved/U-shape = not linear.  Fan = unequal SD." },
  { id: "fc2-6", unit: 2, kind: "formula", front: "Residual formula", back: "residual = observed − predicted = y − ŷ.  Positive = model under-predicted." },
  { id: "fc2-7", unit: 2, kind: "trap", front: "Correlation vs causation", back: "r ≠ causation. Even strong r could be confounding. Causation needs randomized experiment." },
  { id: "fc2-8", unit: 2, kind: "term", front: "Influential point vs outlier", back: "Outlier = large residual. Influential = removing it changes slope/intercept noticeably (often high-leverage in x)." },
  { id: "fc2-9", unit: 2, kind: "interpret", front: "Interpret y-intercept", back: "Predicted [y] when [x] = 0. Often meaningless if x = 0 is far outside data range — extrapolation warning." },

  // ───────────── Unit 3 — Collecting Data
  { id: "fc3-1", unit: 3, kind: "term", front: "SRS vs stratified vs cluster vs systematic", back: "SRS: every group of n equally likely.  Stratified: SRS within each homogeneous stratum.  Cluster: pick whole groups, sample everyone in them.  Systematic: every kth." },
  { id: "fc3-2", unit: 3, kind: "term", front: "Observational study vs experiment", back: "Observational: no treatment imposed. Experiment: researcher imposes a treatment AND uses random assignment." },
  { id: "fc3-3", unit: 3, kind: "term", front: "Confounding variable", back: "A variable associated with BOTH the explanatory variable and the response — you can't tell which causes the effect." },
  { id: "fc3-4", unit: 3, kind: "interpret", front: "Random sampling vs random assignment", back: "Random SAMPLING → generalize to population.  Random ASSIGNMENT → cause-and-effect inference. You need both for both." },
  { id: "fc3-5", unit: 3, kind: "term", front: "Blocking", back: "Group similar units BEFORE randomly assigning treatments within each block. Controls a known source of variation." },
  { id: "fc3-6", unit: 3, kind: "term", front: "Single- vs double-blind", back: "Single: subjects don't know group.  Double: subjects AND researchers/measurers don't know. Reduces bias." },
  { id: "fc3-7", unit: 3, kind: "trap", front: "Voluntary response bias", back: "People with strong opinions self-select. Online polls, call-in surveys. Always overrepresents extremes." },
  { id: "fc3-8", unit: 3, kind: "trap", front: "Undercoverage vs nonresponse", back: "Undercoverage: groups EXCLUDED from sampling frame (e.g. landline-only).  Nonresponse: in the frame but didn't reply." },
  { id: "fc3-9", unit: 3, kind: "term", front: "Placebo & control group", back: "Placebo: fake treatment that looks real. Control group gets it so you can isolate the actual treatment effect." },

  // ───────────── Unit 4 — Probability & Random Variables
  { id: "fc4-1", unit: 4, kind: "formula", front: "General multiplication rule", back: "P(A and B) = P(A) · P(B | A).  If independent: P(A and B) = P(A) · P(B)." },
  { id: "fc4-2", unit: 4, kind: "term", front: "Independence (formal)", back: "A and B are independent iff P(A | B) = P(A) — knowing B doesn't change P(A)." },
  { id: "fc4-3", unit: 4, kind: "trap", front: "Mutually exclusive vs independent", back: "Mutually exclusive: can't both happen, P(A and B) = 0.  Independent: knowing one doesn't change the other. They are NOT the same." },
  { id: "fc4-4", unit: 4, kind: "formula", front: "Binomial mean & SD", back: "X ~ Bin(n,p): μ = np,  σ = √(np(1−p))." },
  { id: "fc4-5", unit: 4, kind: "formula", front: "Geometric distribution", back: "X = trials until first success.  μ = 1/p,  σ = √((1−p)/p²),  P(X = k) = (1−p)^(k−1)·p." },
  { id: "fc4-6", unit: 4, kind: "formula", front: "Expected value of discrete X", back: "E(X) = Σ x · P(x).  Variance = Σ (x − μ)² · P(x)." },
  { id: "fc4-7", unit: 4, kind: "formula", front: "Linear combinations: Var(aX + bY)", back: "If X, Y independent: Var(aX + bY) = a²·Var(X) + b²·Var(Y).  Variance always ADDS for independent — even when subtracting." },
  { id: "fc4-8", unit: 4, kind: "conditions", front: "Binomial conditions (BINS)", back: "B inary outcomes,  I ndependent trials,  N umber of trials fixed,  S ame probability of success p." },
  { id: "fc4-9", unit: 4, kind: "trap", front: "P(at least one) trick", back: "P(at least one) = 1 − P(none) = 1 − (1 − p)^n." },

  // ───────────── Unit 5 — Sampling Distributions
  { id: "fc5-1", unit: 5, kind: "formula", front: "SE of sample mean x̄", back: "σ_x̄ = σ / √n.  Mean of sampling distribution = μ. As n grows, SE shrinks." },
  { id: "fc5-2", unit: 5, kind: "formula", front: "SE of sample proportion p̂", back: "σ_p̂ = √( p(1−p) / n ).  Mean = p." },
  { id: "fc5-3", unit: 5, kind: "term", front: "Central Limit Theorem", back: "For SRS of size n from ANY population with finite μ and σ: as n grows, sampling distribution of x̄ becomes approximately normal. Rule of thumb: n ≥ 30." },
  { id: "fc5-4", unit: 5, kind: "conditions", front: "Large counts condition (proportions)", back: "np ≥ 10 AND n(1−p) ≥ 10. Required for p̂'s distribution to be approximately normal." },
  { id: "fc5-5", unit: 5, kind: "conditions", front: "10% condition (independence)", back: "Sample n must be ≤ 10% of population. Lets you treat sampling without replacement as if independent." },
  { id: "fc5-6", unit: 5, kind: "term", front: "Bias vs variability", back: "Bias = sampling distribution mean ≠ parameter (systematic). Variability = how spread out estimates are. Want low both." },
  { id: "fc5-7", unit: 5, kind: "trap", front: "Sample SD vs sampling distribution SD", back: "s = SD of one sample's data.  σ_x̄ = SD of the sampling distribution of x̄. They mean different things." },
  { id: "fc5-8", unit: 5, kind: "interpret", front: "Effect of larger n on shape", back: "Larger n → smaller SE, more concentrated around μ, closer to normal (regardless of population shape)." },

  // ───────────── Unit 6 — Inference for Proportions
  { id: "fc6-1", unit: 6, kind: "formula", front: "1-prop z-interval", back: "p̂ ± z* · √( p̂(1 − p̂) / n ).  Use p̂ in SE for INTERVAL." },
  { id: "fc6-2", unit: 6, kind: "formula", front: "1-prop z-test SE", back: "SE = √( p₀(1 − p₀) / n ).  Use NULL p₀ in SE for TEST (not p̂)." },
  { id: "fc6-3", unit: 6, kind: "conditions", front: "1-prop conditions", back: "Random sample, 10% condition (n ≤ 10% of pop), Large counts: np₀ ≥ 10 and n(1−p₀) ≥ 10 (test) or np̂ / n(1−p̂) ≥ 10 (interval)." },
  { id: "fc6-4", unit: 6, kind: "term", front: "Type I error", back: "Reject H₀ when H₀ is actually true.  P(Type I) = α." },
  { id: "fc6-5", unit: 6, kind: "term", front: "Type II error", back: "Fail to reject H₀ when H₀ is actually false.  P(Type II) = β." },
  { id: "fc6-6", unit: 6, kind: "term", front: "Power of a test", back: "Power = P(reject H₀ | Hₐ true) = 1 − β. Probability of correctly detecting a real effect." },
  { id: "fc6-7", unit: 6, kind: "interpret", front: "Ways to increase power", back: "↑ sample size n,  ↑ α,  ↑ effect size (true value farther from H₀),  use 1-sided test if appropriate." },
  { id: "fc6-8", unit: 6, kind: "trap", front: "Never accept H₀", back: "We REJECT or FAIL TO REJECT H₀ — never “accept.” Failing to reject = not enough evidence, not proof of truth." },
  { id: "fc6-9", unit: 6, kind: "interpret", front: "Conclusion template (test)", back: "“Because p-value [<>] α, we [reject / fail to reject] H₀. There [is / is not] convincing evidence that [Hₐ in context].”" },

  // ───────────── Unit 7 — Inference for Means
  { id: "fc7-1", unit: 7, kind: "interpret", front: "When to use t vs z", back: "Use t when σ is UNKNOWN (almost always for AP). Use z only when σ is given." },
  { id: "fc7-2", unit: 7, kind: "formula", front: "1-sample t statistic", back: "t = (x̄ − μ₀) / (s / √n),  df = n − 1." },
  { id: "fc7-3", unit: 7, kind: "conditions", front: "1-sample t conditions", back: "Random sample, 10% condition, AND population approximately normal OR n ≥ 30 (CLT)." },
  { id: "fc7-4", unit: 7, kind: "interpret", front: "Matched pairs design", back: "Compute the difference for each pair, then run a 1-sample t on the differences (NOT a 2-sample t)." },
  { id: "fc7-5", unit: 7, kind: "formula", front: "2-sample t df (conservative)", back: "df = min(n₁ − 1, n₂ − 1). Software uses Welch–Satterthwaite, but this is the AP shortcut." },
  { id: "fc7-6", unit: 7, kind: "interpret", front: "Interpret a 95% CI", back: "“We are 95% confident the true [parameter] is between [low] and [high] [units in context].” The METHOD captures the truth 95% of repeated samples." },
  { id: "fc7-7", unit: 7, kind: "term", front: "Robustness of t-procedures", back: "t-procedures are robust to non-normality especially when n is large. Rule of thumb: skewness/outliers OK if n ≥ 30." },
  { id: "fc7-8", unit: 7, kind: "trap", front: "2-sample vs paired", back: "Independent groups → 2-sample t.  Same subject measured twice (or matched pairs) → 1-sample t on differences." },

  // ───────────── Unit 8 — Chi-Square
  { id: "fc8-1", unit: 8, kind: "formula", front: "Expected count formula (2-way table)", back: "Expected = (row total · column total) / grand total." },
  { id: "fc8-2", unit: 8, kind: "formula", front: "Chi-square test statistic", back: "χ² = Σ (O − E)² / E,  where O = observed, E = expected." },
  { id: "fc8-3", unit: 8, kind: "formula", front: "GOF degrees of freedom", back: "df = number of categories − 1." },
  { id: "fc8-4", unit: 8, kind: "formula", front: "2-way table df", back: "df = (rows − 1) · (columns − 1)." },
  { id: "fc8-5", unit: 8, kind: "conditions", front: "χ² conditions", back: "Random sample, 10% condition, AND ALL expected counts ≥ 5." },
  { id: "fc8-6", unit: 8, kind: "interpret", front: "GOF vs Homogeneity vs Independence", back: "GOF: 1 sample, 1 var vs claimed distribution.  Homogeneity: 2+ separate samples, 1 var compared.  Independence: 1 sample, 2 vars." },
  { id: "fc8-7", unit: 8, kind: "trap", front: "How to tell homogeneity from independence", back: "Look at sampling design. Did you take SEPARATE random samples from different populations? → homogeneity. ONE sample classified two ways? → independence." },
  { id: "fc8-8", unit: 8, kind: "trap", front: "χ² is always one-tailed", back: "χ² test is always RIGHT-tailed. Only large χ² values are evidence against H₀ (observed far from expected)." },

  // ───────────── Unit 9 — Inference for Slopes
  { id: "fc9-1", unit: 9, kind: "formula", front: "Slope test statistic", back: "t = b / SE(b),  df = n − 2.  H₀: β = 0  (no linear relationship)." },
  { id: "fc9-2", unit: 9, kind: "formula", front: "CI for population slope", back: "b ± t* · SE(b),  with df = n − 2.  Read SE(b) from the SE Coef column." },
  { id: "fc9-3", unit: 9, kind: "conditions", front: "LINER conditions for slope inference", back: "L inear (residual plot has no pattern), I ndependent observations, N ormal residuals, E qual SD across x, R andom sample." },
  { id: "fc9-4", unit: 9, kind: "interpret", front: "CI for slope excludes 0 — what now?", back: "Convincing evidence of a nonzero linear relationship. If entirely positive → positive association; entirely negative → negative." },
  { id: "fc9-5", unit: 9, kind: "interpret", front: "Reading regression output", back: "Coef = b, SE Coef = SE(b), t = b/SE, P = p-value, S = SD of residuals, R-Sq = r²." },
  { id: "fc9-6", unit: 9, kind: "interpret", front: "What does s (residual SD) tell you?", back: "Typical size of a residual — typical prediction error in y units." },
  { id: "fc9-7", unit: 9, kind: "interpret", front: "Interpret r² in regression context", back: "r² = proportion of variation in y explained by the linear regression on x." },
  { id: "fc9-8", unit: 9, kind: "trap", front: "Equal-SD condition violation", back: "Fan-shaped residual plot = unequal SD violated. Inference on slope is unreliable." }
];

export function flashcardsForUnit(unit: number): Flashcard[] {
  return FLASHCARDS.filter((c) => c.unit === unit);
}
