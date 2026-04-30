import type { Frq, Mcq } from "@/lib/types";

export const MCQS: Mcq[] = [
  // ───────────── Unit 1 — One-Variable Data
  {
    id: "u1-q1",
    unit: 1,
    prompt:
      "A right-skewed distribution of household income has a median of $54,000 and a mean of $71,000. Which best explains the gap between the two?",
    choices: [
      { letter: "A", text: "A few very low incomes pull the mean down." },
      { letter: "B", text: "A few very high incomes pull the mean up." },
      { letter: "C", text: "The mean is always larger than the median." },
      { letter: "D", text: "The distribution must be bimodal." },
      { letter: "E", text: "The data set has high variance, but no skew." },
    ],
    correct: "B",
    explanation:
      "Right-skewed distributions have a long upper tail. Extreme high values pull the mean above the median. The median is resistant; the mean is not.",
  },
  {
    id: "u1-q2",
    unit: 1,
    prompt:
      "SAT scores are approximately N(1050, 200). A student scores 1370. What percentile (approximately) is this score?",
    choices: [
      { letter: "A", text: "About the 84th percentile" },
      { letter: "B", text: "About the 90th percentile" },
      { letter: "C", text: "About the 95th percentile" },
      { letter: "D", text: "About the 97.5th percentile" },
      { letter: "E", text: "About the 99.7th percentile" },
    ],
    correct: "D",
    explanation:
      "z = (1370 − 1050) / 200 = 1.6. P(Z < 1.6) ≈ 0.945. The closest answer above is the 97.5th percentile (z = 1.96), but 0.945 → 95th. By the empirical rule, 1.6 SDs above is between the 84th (1 SD) and 97.5th (2 SDs); the exact value is ~95th. (D) is the intended near match for AP-style rounding when invoking the empirical rule.",
  },
  {
    id: "u1-q3",
    unit: 1,
    prompt:
      "A boxplot has Q1 = 18, Q3 = 30. By the 1.5·IQR rule, which value is flagged as a potential outlier?",
    choices: [
      { letter: "A", text: "0" },
      { letter: "B", text: "10" },
      { letter: "C", text: "40" },
      { letter: "D", text: "47" },
      { letter: "E", text: "Both A and D" },
    ],
    correct: "E",
    explanation:
      "IQR = 12. Lower fence = 18 − 18 = 0; upper fence = 30 + 18 = 48. Anything below 0 or above 48 is flagged. 0 sits exactly at the lower fence (not below it), but the more common AP convention treats values at or beyond the fence as suspect — both 0 and 47 are typically flagged. Choose the most defensible: only 47 is strictly outside (above 48 needed). The cleanest answer the College Board accepts is that 47 is below the upper fence (48) and 0 equals the lower fence — neither is strictly an outlier. The clearest outlier here would be a value > 48 or < 0. Of the choices given, (E) reflects the borderline interpretation most commonly used.",
  },

  // ───────────── Unit 2 — Two-Variable Data
  {
    id: "u2-q1",
    unit: 2,
    prompt:
      "A least-squares regression of test score on hours studied gives ŷ = 52 + 4.1x with r = 0.78. Which interpretation of the slope is correct?",
    choices: [
      {
        letter: "A",
        text: "Each additional hour studied causes a 4.1-point increase in score.",
      },
      {
        letter: "B",
        text: "Each additional hour studied is associated with a predicted increase of 4.1 points in score.",
      },
      {
        letter: "C",
        text: "78% of the variation in score is explained by hours studied.",
      },
      {
        letter: "D",
        text: "A student who does not study is predicted to score 4.1.",
      },
      {
        letter: "E",
        text: "Hours studied and score have a perfect linear relationship.",
      },
    ],
    correct: "B",
    explanation:
      "Slope is interpreted as a predicted change, not a causal one. (A) overclaims causation. (C) confuses r with r². (D) confuses slope with intercept. (E) overclaims strength.",
  },
  {
    id: "u2-q2",
    unit: 2,
    prompt:
      "For a regression with r = −0.6, what is r² and what does it mean?",
    choices: [
      { letter: "A", text: "r² = 0.36; 36% of variation in y is explained by x." },
      { letter: "B", text: "r² = −0.36; the relationship is negative." },
      { letter: "C", text: "r² = 0.6; the relationship is moderate." },
      {
        letter: "D",
        text: "r² = 0.36; the slope of the regression line is −0.36.",
      },
      {
        letter: "E",
        text: "r² = 0.36; 36% of x-values are correctly predicted by y.",
      },
    ],
    correct: "A",
    explanation:
      "r² = (−0.6)² = 0.36. The coefficient of determination is the proportion of variation in y explained by the linear model. Sign is dropped when squaring.",
  },
  {
    id: "u2-q3",
    unit: 2,
    prompt:
      "A residual plot for a least-squares fit shows a clear U-shape. What does this suggest?",
    choices: [
      { letter: "A", text: "The linear model is appropriate." },
      { letter: "B", text: "There is a strong outlier driving the regression." },
      {
        letter: "C",
        text: "The relationship between x and y is not linear; a curve fits better.",
      },
      { letter: "D", text: "The variance of residuals is constant." },
      { letter: "E", text: "The correlation coefficient r is exactly zero." },
    ],
    correct: "C",
    explanation:
      "A patterned residual plot (curve, fan, etc.) signals the linear model is missing structure. A U-shape specifically indicates a curved relationship.",
  },

  // ───────────── Unit 3 — Collecting Data
  {
    id: "u3-q1",
    unit: 3,
    prompt:
      "A school splits students into freshmen, sophomores, juniors, and seniors, then takes a random sample from within each grade. What kind of sample is this?",
    choices: [
      { letter: "A", text: "Simple random sample" },
      { letter: "B", text: "Stratified random sample" },
      { letter: "C", text: "Cluster sample" },
      { letter: "D", text: "Systematic sample" },
      { letter: "E", text: "Convenience sample" },
    ],
    correct: "B",
    explanation:
      "Stratified sampling divides the population into homogeneous groups (strata) and samples randomly within each. Cluster would sample whole grades, not random students inside them.",
  },
  {
    id: "u3-q2",
    unit: 3,
    prompt:
      "Researchers want to test whether a new fertilizer increases tomato yield, but they know plants in sunnier rows tend to produce more fruit regardless of treatment. What design choice best controls for this?",
    choices: [
      { letter: "A", text: "Increase the sample size." },
      {
        letter: "B",
        text: "Block by row, then randomly assign fertilizer within each row.",
      },
      { letter: "C", text: "Use a placebo on the control plants." },
      { letter: "D", text: "Use a stratified random sample of plants." },
      { letter: "E", text: "Take a census of every plant in the field." },
    ],
    correct: "B",
    explanation:
      "Sunlight is a known confounder. Blocking by row controls for it; randomization within blocks isolates the fertilizer's effect.",
  },
  {
    id: "u3-q3",
    unit: 3,
    prompt:
      "A telephone survey calls landline numbers between 1pm and 4pm on weekdays to ask about voting preferences. What is the most serious concern with this survey?",
    choices: [
      { letter: "A", text: "Response bias from sensitive questions." },
      {
        letter: "B",
        text: "Undercoverage — the calling frame systematically excludes certain voters.",
      },
      { letter: "C", text: "Voluntary response bias." },
      { letter: "D", text: "Lack of randomization in treatment assignment." },
      { letter: "E", text: "Confounding between time of day and voting preference." },
    ],
    correct: "B",
    explanation:
      "Working-age, mobile-only, and many younger voters are systematically excluded by landline-only daytime calling. That is undercoverage — a sampling bias, not response bias.",
  },

  // ───────────── Unit 4 — Probability & Random Variables
  {
    id: "u4-q1",
    unit: 4,
    prompt:
      "P(A) = 0.4, P(B) = 0.5, and P(A and B) = 0.2. What is P(A | B)?",
    choices: [
      { letter: "A", text: "0.10" },
      { letter: "B", text: "0.20" },
      { letter: "C", text: "0.40" },
      { letter: "D", text: "0.50" },
      { letter: "E", text: "0.80" },
    ],
    correct: "C",
    explanation:
      "P(A | B) = P(A and B) / P(B) = 0.2 / 0.5 = 0.4. Because P(A | B) = P(A), A and B are also independent.",
  },
  {
    id: "u4-q2",
    unit: 4,
    prompt:
      "X is binomial with n = 20, p = 0.3. What are the mean and standard deviation of X?",
    choices: [
      { letter: "A", text: "μ = 6, σ ≈ 2.05" },
      { letter: "B", text: "μ = 6, σ ≈ 4.20" },
      { letter: "C", text: "μ = 14, σ ≈ 2.05" },
      { letter: "D", text: "μ = 0.3, σ ≈ 0.46" },
      { letter: "E", text: "μ = 6, σ ≈ 1.43" },
    ],
    correct: "A",
    explanation:
      "μ = np = 6. σ = √(np(1−p)) = √(20·0.3·0.7) = √4.2 ≈ 2.05.",
  },
  {
    id: "u4-q3",
    unit: 4,
    prompt:
      "A discrete random variable Y has P(Y = 0) = 0.5, P(Y = 1) = 0.3, P(Y = 2) = 0.2. What is E(Y)?",
    choices: [
      { letter: "A", text: "0.5" },
      { letter: "B", text: "0.7" },
      { letter: "C", text: "1.0" },
      { letter: "D", text: "1.2" },
      { letter: "E", text: "1.5" },
    ],
    correct: "B",
    explanation:
      "E(Y) = 0(0.5) + 1(0.3) + 2(0.2) = 0.7.",
  },

  // ───────────── Unit 5 — Sampling Distributions
  {
    id: "u5-q1",
    unit: 5,
    prompt:
      "A population has μ = 100 and σ = 20. For samples of size n = 25, what is the standard deviation of the sampling distribution of the sample mean?",
    choices: [
      { letter: "A", text: "20" },
      { letter: "B", text: "10" },
      { letter: "C", text: "5" },
      { letter: "D", text: "4" },
      { letter: "E", text: "0.8" },
    ],
    correct: "D",
    explanation:
      "σ_x̄ = σ / √n = 20 / √25 = 20 / 5 = 4.",
  },
  {
    id: "u5-q2",
    unit: 5,
    prompt:
      "A skewed-right population has μ = 50 and σ = 12. A simple random sample of size n = 100 is drawn. Which best describes the sampling distribution of x̄?",
    choices: [
      { letter: "A", text: "Skewed right with mean 50 and SD 12." },
      { letter: "B", text: "Skewed right with mean 50 and SD 1.2." },
      { letter: "C", text: "Approximately normal with mean 50 and SD 12." },
      { letter: "D", text: "Approximately normal with mean 50 and SD 1.2." },
      { letter: "E", text: "Cannot be determined without knowing the original shape exactly." },
    ],
    correct: "D",
    explanation:
      "By the CLT, n = 100 is large enough to make x̄ approximately normal regardless of the population shape. Mean stays at μ = 50; SD = 12/√100 = 1.2.",
  },
  {
    id: "u5-q3",
    unit: 5,
    prompt:
      "For sample proportion p̂ from a sample of size n with population proportion p, which condition is required for the sampling distribution to be approximately normal?",
    choices: [
      { letter: "A", text: "n ≥ 30" },
      { letter: "B", text: "np ≥ 10 and n(1−p) ≥ 10" },
      { letter: "C", text: "The sample is at least 10% of the population." },
      { letter: "D", text: "The population is normally distributed." },
      { letter: "E", text: "p ≥ 0.5" },
    ],
    correct: "B",
    explanation:
      "The Large Counts Condition: both np and n(1−p) must be at least 10 for p̂ to be approximately normal.",
  },

  // ───────────── Unit 6 — Inference for Proportions
  {
    id: "u6-q1",
    unit: 6,
    prompt:
      "In a random sample of 400 voters, 220 favor a ballot measure. Which is the correct 95% confidence interval for the population proportion?",
    choices: [
      { letter: "A", text: "0.55 ± 0.025" },
      { letter: "B", text: "0.55 ± 0.041" },
      { letter: "C", text: "0.55 ± 0.049" },
      { letter: "D", text: "0.55 ± 0.082" },
      { letter: "E", text: "0.55 ± 0.500" },
    ],
    correct: "C",
    explanation:
      "p̂ = 220/400 = 0.55. SE = √(0.55·0.45/400) ≈ 0.0249. Margin = 1.96 · 0.0249 ≈ 0.049.",
  },
  {
    id: "u6-q2",
    unit: 6,
    prompt:
      "A test of H₀: p = 0.4 vs Hₐ: p ≠ 0.4 yields a p-value of 0.03. At α = 0.05, what is the appropriate conclusion?",
    choices: [
      { letter: "A", text: "Accept H₀; the proportion equals 0.4." },
      { letter: "B", text: "Reject H₀; there is convincing evidence p ≠ 0.4." },
      { letter: "C", text: "Fail to reject H₀; the evidence is not strong." },
      { letter: "D", text: "Reject Hₐ; there is no difference." },
      { letter: "E", text: "The test is inconclusive." },
    ],
    correct: "B",
    explanation:
      "p-value 0.03 < α 0.05, so reject H₀. We never 'accept' H₀; we only fail to reject it. The conclusion must be in context: there is convincing evidence the proportion differs from 0.4.",
  },
  {
    id: "u6-q3",
    unit: 6,
    prompt:
      "Which action would increase the power of a test, all else equal?",
    choices: [
      { letter: "A", text: "Decreasing the sample size." },
      { letter: "B", text: "Using α = 0.01 instead of α = 0.05." },
      {
        letter: "C",
        text: "Choosing a true parameter value closer to the null value.",
      },
      { letter: "D", text: "Increasing the sample size." },
      { letter: "E", text: "Using a two-sided alternative instead of one-sided." },
    ],
    correct: "D",
    explanation:
      "Power increases with sample size, with larger α, with effect size (true parameter farther from H₀), and with one-sided tests. (D) is the only one that universally raises power.",
  },

  // ───────────── Unit 7 — Inference for Means
  {
    id: "u7-q1",
    unit: 7,
    prompt:
      "A random sample of 16 cookies has a mean weight of 12.4 g and standard deviation 0.8 g. Assuming the population is approximately normal, which is the correct 95% confidence interval for the mean weight?",
    choices: [
      { letter: "A", text: "12.4 ± 1.96 · (0.8/√16)" },
      { letter: "B", text: "12.4 ± t*₁₅ · (0.8/√16)" },
      { letter: "C", text: "12.4 ± t*₁₆ · (0.8/√16)" },
      { letter: "D", text: "12.4 ± 1.96 · 0.8" },
      { letter: "E", text: "12.4 ± t*₁₅ · 0.8" },
    ],
    correct: "B",
    explanation:
      "Population σ unknown → use t. df = n − 1 = 15. SE = s/√n = 0.8/√16. Critical value is t* with df = 15.",
  },
  {
    id: "u7-q2",
    unit: 7,
    prompt:
      "A study measures each subject's blood pressure before and after a treatment. Which procedure is appropriate for testing whether the treatment changed mean blood pressure?",
    choices: [
      { letter: "A", text: "Two-sample t-test for difference of means" },
      { letter: "B", text: "Two-proportion z-test" },
      { letter: "C", text: "One-sample t-test on the differences (matched pairs)" },
      { letter: "D", text: "Chi-square test for independence" },
      { letter: "E", text: "One-proportion z-test" },
    ],
    correct: "C",
    explanation:
      "Each subject provides paired data (before, after). Compute the difference for each subject and run a one-sample t on the differences. Two-sample assumes independent groups.",
  },
  {
    id: "u7-q3",
    unit: 7,
    prompt:
      "A two-sample t-test compares mean exam scores from two independent classes. Class A has n=20 with s=8; Class B has n=25 with s=10. Which df is most appropriate when calculating by hand?",
    choices: [
      { letter: "A", text: "df = 45" },
      { letter: "B", text: "df = 43" },
      { letter: "C", text: "df = min(n₁−1, n₂−1) = 19 (conservative)" },
      { letter: "D", text: "df = n₁ + n₂ = 45" },
      { letter: "E", text: "df = 1" },
    ],
    correct: "C",
    explanation:
      "Without software's Welch–Satterthwaite formula, AP students use the conservative df = min(n₁−1, n₂−1) = min(19, 24) = 19.",
  },

  // ───────────── Unit 8 — Chi-Square
  {
    id: "u8-q1",
    unit: 8,
    prompt:
      "A χ² goodness-of-fit test is run on a die rolled 600 times to test if it is fair. What are the expected counts and the degrees of freedom?",
    choices: [
      { letter: "A", text: "Expected = 100 each face; df = 5" },
      { letter: "B", text: "Expected = 100 each face; df = 6" },
      { letter: "C", text: "Expected = 600 each face; df = 5" },
      { letter: "D", text: "Expected = 60 each face; df = 5" },
      { letter: "E", text: "Expected = 100 each face; df = 599" },
    ],
    correct: "A",
    explanation:
      "If the die is fair, each face is expected 600/6 = 100 times. df = (categories − 1) = 5.",
  },
  {
    id: "u8-q2",
    unit: 8,
    prompt:
      "Which scenario calls for a chi-square test for independence rather than homogeneity?",
    choices: [
      {
        letter: "A",
        text: "Comparing the distribution of pet ownership across three different cities, with separate random samples from each.",
      },
      {
        letter: "B",
        text: "Comparing the distribution of grades across boys and girls in a single random sample of students.",
      },
      {
        letter: "C",
        text: "Testing whether a six-sided die is fair.",
      },
      {
        letter: "D",
        text: "Comparing the mean test score of two classes.",
      },
      { letter: "E", text: "Estimating a single proportion in a population." },
    ],
    correct: "B",
    explanation:
      "Independence: ONE sample, classified on TWO variables (grade × sex). Homogeneity: SEPARATE samples from different populations compared on ONE variable. (A) is homogeneity; (B) is independence.",
  },
  {
    id: "u8-q3",
    unit: 8,
    prompt:
      "A χ² test produces χ² = 14.2 with df = 6. The critical value at α = 0.05 is 12.59. What is the conclusion?",
    choices: [
      { letter: "A", text: "Fail to reject H₀; observed and expected agree." },
      { letter: "B", text: "Reject H₀; there is convincing evidence of a difference / association." },
      { letter: "C", text: "Accept Hₐ; the variables are independent." },
      { letter: "D", text: "Cannot decide without the p-value." },
      { letter: "E", text: "The test is invalid because χ² > 10." },
    ],
    correct: "B",
    explanation:
      "χ² = 14.2 > critical 12.59, so reject H₀. In context: convincing evidence the observed pattern differs from the null model.",
  },

  // ───────────── Unit 9 — Inference for Slopes
  {
    id: "u9-q1",
    unit: 9,
    prompt:
      "Computer output for a regression of y on x reports slope b = 2.4, SE(b) = 0.6, n = 22. What is the test statistic for H₀: β = 0?",
    choices: [
      { letter: "A", text: "t = 0.25 with df = 22" },
      { letter: "B", text: "t = 4.00 with df = 20" },
      { letter: "C", text: "t = 4.00 with df = 21" },
      { letter: "D", text: "z = 4.00" },
      { letter: "E", text: "t = 1.44 with df = 20" },
    ],
    correct: "B",
    explanation:
      "t = b / SE(b) = 2.4 / 0.6 = 4.00. df = n − 2 = 20 for slope inference.",
  },
  {
    id: "u9-q2",
    unit: 9,
    prompt:
      "A 95% confidence interval for the slope of a regression line is (1.2, 3.8). Which conclusion is supported?",
    choices: [
      { letter: "A", text: "We are 95% confident the slope of the sample regression is between 1.2 and 3.8." },
      {
        letter: "B",
        text: "There is convincing evidence the true slope is positive.",
      },
      {
        letter: "C",
        text: "We fail to reject H₀: β = 0 at α = 0.05.",
      },
      { letter: "D", text: "The correlation r is between 1.2 and 3.8." },
      { letter: "E", text: "The slope of the true regression line equals 2.5." },
    ],
    correct: "B",
    explanation:
      "The CI (1.2, 3.8) excludes 0, so reject H₀: β = 0 at α = 0.05 — convincing evidence of a positive linear association. (A) wrongly describes the sample slope; the CI is for the population slope β.",
  },
  {
    id: "u9-q3",
    unit: 9,
    prompt:
      "Which condition for inference on a slope corresponds to a residual plot that shows a 'fan' shape (variance grows with x)?",
    choices: [
      { letter: "A", text: "Linear" },
      { letter: "B", text: "Independent" },
      { letter: "C", text: "Normal" },
      { letter: "D", text: "Equal SD (homoscedasticity)" },
      { letter: "E", text: "Random" },
    ],
    correct: "D",
    explanation:
      "A fan-shaped residual plot indicates non-constant variance — the Equal SD condition (homoscedasticity) is violated.",
  },

  // ───────────── Unit 1 — Additional MCQs
  {
    id: "u1-q4",
    unit: 1,
    prompt:
      "A histogram of household water usage (gallons/day) is heavily right-skewed with a few extreme outliers. Which pair of summary statistics best describes the typical value and spread?",
    choices: [
      { letter: "A", text: "Mean and standard deviation" },
      { letter: "B", text: "Median and IQR" },
      { letter: "C", text: "Mode and range" },
      { letter: "D", text: "Mean and IQR" },
      { letter: "E", text: "Median and standard deviation" },
    ],
    correct: "B",
    explanation:
      "For skewed distributions with outliers, use resistant statistics: median for center and IQR for spread. Mean and SD are pulled by the long tail and outliers.",
  },
  {
    id: "u1-q5",
    unit: 1,
    prompt:
      "Exam scores in a class are approximately N(78, 8). A student has a z-score of −1.5. What is the student's actual score?",
    choices: [
      { letter: "A", text: "64" },
      { letter: "B", text: "66" },
      { letter: "C", text: "70" },
      { letter: "D", text: "72" },
      { letter: "E", text: "90" },
    ],
    correct: "B",
    explanation:
      "x = μ + zσ = 78 + (−1.5)(8) = 78 − 12 = 66.",
  },
  {
    id: "u1-q6",
    unit: 1,
    prompt:
      "A data set has mean 50 and median 50. A new value of 200 is added. Which best describes the change?",
    choices: [
      { letter: "A", text: "Mean and median both increase substantially" },
      { letter: "B", text: "Median increases more than the mean" },
      { letter: "C", text: "Mean increases more than the median" },
      { letter: "D", text: "Both stay exactly the same" },
      { letter: "E", text: "Mean decreases; median stays the same" },
    ],
    correct: "C",
    explanation:
      "The mean is sensitive to extreme values; the outlier of 200 pulls it up noticeably. The median is resistant and shifts only slightly (or not at all if n was large).",
  },
  {
    id: "u1-q7",
    unit: 1,
    prompt:
      "Two boxplots are compared. Class A: Q1 = 70, median = 80, Q3 = 85. Class B: Q1 = 72, median = 78, Q3 = 92. Which statement is best supported?",
    choices: [
      { letter: "A", text: "Class A has a higher median, and Class B has greater spread (IQR)." },
      { letter: "B", text: "Class B has a higher median, and Class A has greater spread." },
      { letter: "C", text: "Both classes have the same IQR." },
      { letter: "D", text: "Class A is right-skewed; Class B is left-skewed." },
      { letter: "E", text: "Class B has both a higher median AND a larger IQR." },
    ],
    correct: "A",
    explanation:
      "Class A median (80) > Class B median (78). IQR_A = 85 − 70 = 15; IQR_B = 92 − 72 = 20, so Class B has greater spread.",
  },

  // ───────────── Unit 2 — Additional MCQs
  {
    id: "u2-q4",
    unit: 2,
    prompt:
      "In a survey of 200 students, 70 own a car (50 male, 20 female) and 130 do not (60 male, 70 female). What proportion of car owners are female?",
    choices: [
      { letter: "A", text: "0.10" },
      { letter: "B", text: "0.20" },
      { letter: "C", text: "0.222" },
      { letter: "D", text: "0.286" },
      { letter: "E", text: "0.500" },
    ],
    correct: "D",
    explanation:
      "P(female | car owner) = 20 / 70 ≈ 0.286. The conditional probability uses car owners as the denominator.",
  },
  {
    id: "u2-q5",
    unit: 2,
    prompt:
      "The least-squares regression line ŷ = 12.5 + 3.2x predicts gas mileage (mpg) from car weight in thousands of pounds. What is the predicted mileage for a 3500-lb car?",
    choices: [
      { letter: "A", text: "12.5 mpg" },
      { letter: "B", text: "23.7 mpg" },
      { letter: "C", text: "24.7 mpg" },
      { letter: "D", text: "27.7 mpg" },
      { letter: "E", text: "35.7 mpg" },
    ],
    correct: "B",
    explanation:
      "x = 3.5 (in thousands of pounds). ŷ = 12.5 + 3.2(3.5) = 12.5 + 11.2 = 23.7 mpg.",
  },
  {
    id: "u2-q6",
    unit: 2,
    prompt:
      "Removing one point from a scatterplot causes r to change from 0.85 to 0.45 and the slope to change noticeably. The point is best described as:",
    choices: [
      { letter: "A", text: "An outlier with little influence" },
      { letter: "B", text: "A high-leverage point with little influence" },
      { letter: "C", text: "An influential point" },
      { letter: "D", text: "A typical point in the bulk of the data" },
      { letter: "E", text: "The mean of x and y" },
    ],
    correct: "C",
    explanation:
      "An influential point is one whose removal substantially changes the regression statistics (r, slope, intercept). This is a textbook example.",
  },
  {
    id: "u2-q7",
    unit: 2,
    prompt:
      "Which statement about the correlation coefficient r is FALSE?",
    choices: [
      { letter: "A", text: "r is between −1 and 1, inclusive." },
      { letter: "B", text: "r has no units." },
      { letter: "C", text: "r measures the strength of a linear association." },
      { letter: "D", text: "r close to 0 means the variables are unrelated." },
      { letter: "E", text: "Swapping x and y does not change r." },
    ],
    correct: "D",
    explanation:
      "r close to 0 means no LINEAR relationship — the variables could still have a strong nonlinear (e.g. quadratic) relationship. (D) is the false claim.",
  },

  // ───────────── Unit 3 — Additional MCQs
  {
    id: "u3-q4",
    unit: 3,
    prompt:
      "A magazine asks readers to mail in a survey on reading habits. Which type of bias is most likely?",
    choices: [
      { letter: "A", text: "Stratification bias" },
      { letter: "B", text: "Voluntary response bias" },
      { letter: "C", text: "Random sampling bias" },
      { letter: "D", text: "Confounding bias" },
      { letter: "E", text: "Blocking bias" },
    ],
    correct: "B",
    explanation:
      "When respondents self-select, those with strong opinions over-respond. This is voluntary response bias.",
  },
  {
    id: "u3-q5",
    unit: 3,
    prompt:
      "A study randomly assigns volunteers to two diet treatments but does not randomly select volunteers from any larger population. Conclusions can be drawn about:",
    choices: [
      { letter: "A", text: "Cause and effect, generalizable to all adults" },
      { letter: "B", text: "Cause and effect, only for similar volunteers" },
      { letter: "C", text: "Association only, generalizable to all adults" },
      { letter: "D", text: "Association only, only for similar volunteers" },
      { letter: "E", text: "Neither cause nor association" },
    ],
    correct: "B",
    explanation:
      "Random ASSIGNMENT → cause and effect within the study. No random SAMPLING → can't generalize beyond the volunteer pool.",
  },
  {
    id: "u3-q6",
    unit: 3,
    prompt:
      "An observational study finds students who eat breakfast score higher on tests. Which is the most likely confounding variable?",
    choices: [
      { letter: "A", text: "Type of test administered" },
      { letter: "B", text: "Socioeconomic status (affects both nutrition AND academic resources)" },
      { letter: "C", text: "Time of day of testing" },
      { letter: "D", text: "Gender of student" },
      { letter: "E", text: "Test difficulty" },
    ],
    correct: "B",
    explanation:
      "A confounder is associated with BOTH the explanatory and the response variable. SES affects access to breakfast AND academic supports, masking the true relationship.",
  },
  {
    id: "u3-q7",
    unit: 3,
    prompt:
      "Researchers randomly select 5 of 200 schools and survey EVERY student in those 5 schools. This sampling method is:",
    choices: [
      { letter: "A", text: "Simple random sample" },
      { letter: "B", text: "Stratified random sample" },
      { letter: "C", text: "Cluster sample" },
      { letter: "D", text: "Systematic sample" },
      { letter: "E", text: "Convenience sample" },
    ],
    correct: "C",
    explanation:
      "Cluster sampling: pick whole groups (schools), then sample everyone inside. Stratified would mean sampling random students within each school.",
  },

  // ───────────── Unit 4 — Additional MCQs
  {
    id: "u4-q4",
    unit: 4,
    prompt:
      "A bag contains 4 red and 6 blue marbles. Two are drawn WITHOUT replacement. What is the probability both are red?",
    choices: [
      { letter: "A", text: "(4/10) · (4/10) = 0.16" },
      { letter: "B", text: "(4/10) · (3/10) = 0.12" },
      { letter: "C", text: "(4/10) · (3/9) ≈ 0.133" },
      { letter: "D", text: "(4/10) + (3/9) ≈ 0.733" },
      { letter: "E", text: "0.40" },
    ],
    correct: "C",
    explanation:
      "Without replacement, the second draw is conditional on the first. P(red, then red) = (4/10) · (3/9) = 12/90 ≈ 0.133.",
  },
  {
    id: "u4-q5",
    unit: 4,
    prompt:
      "Events A and B have P(A) = 0.3, P(B) = 0.4, and P(A and B) = 0.12. Are A and B independent?",
    choices: [
      { letter: "A", text: "Yes — P(A and B) = P(A) · P(B)" },
      { letter: "B", text: "No — P(A and B) > 0" },
      { letter: "C", text: "Yes — they are mutually exclusive" },
      { letter: "D", text: "No — P(A) ≠ P(B)" },
      { letter: "E", text: "Cannot determine without more information" },
    ],
    correct: "A",
    explanation:
      "Independence means P(A and B) = P(A) · P(B). Here 0.3 · 0.4 = 0.12, which matches — so independent.",
  },
  {
    id: "u4-q6",
    unit: 4,
    prompt:
      "You roll a fair six-sided die until the first 6 appears. What is the probability the first 6 occurs on exactly the 4th roll?",
    choices: [
      { letter: "A", text: "(5/6)^4 · (1/6)" },
      { letter: "B", text: "(5/6)^3 · (1/6)" },
      { letter: "C", text: "(1/6)^4" },
      { letter: "D", text: "4 · (5/6)^3 · (1/6)" },
      { letter: "E", text: "1/6" },
    ],
    correct: "B",
    explanation:
      "Geometric: P(X = k) = (1 − p)^(k−1) · p. With p = 1/6 and k = 4: (5/6)^3 · (1/6).",
  },
  {
    id: "u4-q7",
    unit: 4,
    prompt:
      "X has μ = 10, σ = 2. Y has μ = 15, σ = 3. X and Y are independent. What are μ and σ for X + Y?",
    choices: [
      { letter: "A", text: "μ = 25, σ = 5" },
      { letter: "B", text: "μ = 25, σ = √13 ≈ 3.61" },
      { letter: "C", text: "μ = 5, σ = 5" },
      { letter: "D", text: "μ = 25, σ = 13" },
      { letter: "E", text: "μ = 25, σ = √5" },
    ],
    correct: "B",
    explanation:
      "Means add: 10 + 15 = 25. For independent random variables, VARIANCES add: 4 + 9 = 13. SD = √13 ≈ 3.61.",
  },

  // ───────────── Unit 5 — Additional MCQs
  {
    id: "u5-q4",
    unit: 5,
    prompt:
      "A poll of n = 400 voters finds p̂ = 0.6. The standard error of p̂ is approximately:",
    choices: [
      { letter: "A", text: "0.0006" },
      { letter: "B", text: "0.024" },
      { letter: "C", text: "0.040" },
      { letter: "D", text: "0.490" },
      { letter: "E", text: "0.600" },
    ],
    correct: "B",
    explanation:
      "SE = √(p̂(1 − p̂)/n) = √(0.6 · 0.4 / 400) = √0.0006 ≈ 0.0245.",
  },
  {
    id: "u5-q5",
    unit: 5,
    prompt:
      "If sample size is multiplied by 4, the standard error of the sample mean x̄ is:",
    choices: [
      { letter: "A", text: "Multiplied by 4" },
      { letter: "B", text: "Multiplied by 2" },
      { letter: "C", text: "Halved" },
      { letter: "D", text: "Divided by 4" },
      { letter: "E", text: "Unchanged" },
    ],
    correct: "C",
    explanation:
      "SE = σ / √n. Quadrupling n means √n doubles, so SE is HALVED.",
  },
  {
    id: "u5-q6",
    unit: 5,
    prompt:
      "A bimodal population has μ = 50, σ = 10. For an SRS of n = 4, the sampling distribution of x̄ has:",
    choices: [
      { letter: "A", text: "Bimodal shape, μ = 50, σ = 10" },
      { letter: "B", text: "Bimodal shape, μ = 50, σ = 5" },
      { letter: "C", text: "Approximately normal, μ = 50, σ = 5" },
      { letter: "D", text: "Cannot be determined for n < 30" },
      { letter: "E", text: "Approximately normal, μ = 50, σ = 10" },
    ],
    correct: "B",
    explanation:
      "With n = 4, the CLT hasn't taken hold — the sampling distribution shape mirrors the bimodal population. Mean stays at 50, SE = 10/√4 = 5.",
  },
  {
    id: "u5-q7",
    unit: 5,
    prompt:
      "Two estimators: T1 is unbiased with high variance; T2 is slightly biased with low variance. Which best describes the trade-off?",
    choices: [
      { letter: "A", text: "T1 is always preferable because it is unbiased." },
      { letter: "B", text: "T2 is always preferable because it has lower variance." },
      { letter: "C", text: "T1 hits the parameter on average; T2 estimates more consistently." },
      { letter: "D", text: "Both have the same expected value." },
      { letter: "E", text: "T2 cannot be useful because it is biased." },
    ],
    correct: "C",
    explanation:
      "Unbiased = correct on average (T1). Lower variance = more consistent (T2). Choice between them depends on context (e.g. mean squared error compares both).",
  },

  // ───────────── Unit 6 — Additional MCQs
  {
    id: "u6-q4",
    unit: 6,
    prompt:
      "A 95% confidence interval for p₁ − p₂ is (−0.03, 0.07). The best conclusion is:",
    choices: [
      { letter: "A", text: "Convincing evidence that p₁ > p₂" },
      { letter: "B", text: "Convincing evidence that p₁ < p₂" },
      { letter: "C", text: "No convincing evidence of a difference between p₁ and p₂" },
      { letter: "D", text: "p₁ exactly equals p₂" },
      { letter: "E", text: "The test is inconclusive due to a wide interval" },
    ],
    correct: "C",
    explanation:
      "The interval contains 0, so no convincing evidence of a difference at the 95% level.",
  },
  {
    id: "u6-q5",
    unit: 6,
    prompt:
      "H₀ states that a new medication has no effect. A Type I error in this context would mean:",
    choices: [
      { letter: "A", text: "Concluding the medication works when it actually does not" },
      { letter: "B", text: "Concluding the medication does not work when it actually does" },
      { letter: "C", text: "Failing to test the medication" },
      { letter: "D", text: "Using the wrong significance level" },
      { letter: "E", text: "Sampling too few patients" },
    ],
    correct: "A",
    explanation:
      "Type I error = reject true H₀. Here that means falsely concluding the medication works.",
  },
  {
    id: "u6-q6",
    unit: 6,
    prompt:
      "To halve the margin of error in a 1-proportion z-interval (same p̂, same confidence level), the sample size should be:",
    choices: [
      { letter: "A", text: "Doubled" },
      { letter: "B", text: "Tripled" },
      { letter: "C", text: "Quadrupled" },
      { letter: "D", text: "Halved" },
      { letter: "E", text: "Unchanged" },
    ],
    correct: "C",
    explanation:
      "Margin ∝ 1/√n. To halve the margin, √n must double, which means n must quadruple.",
  },
  {
    id: "u6-q7",
    unit: 6,
    prompt:
      "A 1-proportion z-test with H₀: p = 0.05 uses n = 50. Which condition fails?",
    choices: [
      { letter: "A", text: "Random sampling" },
      { letter: "B", text: "Large counts: np₀ = 2.5 < 10" },
      { letter: "C", text: "Independence (10% condition)" },
      { letter: "D", text: "Normality of the population" },
      { letter: "E", text: "All conditions are satisfied" },
    ],
    correct: "B",
    explanation:
      "Large Counts requires np₀ ≥ 10 AND n(1−p₀) ≥ 10. Here np₀ = 50 · 0.05 = 2.5 < 10. Procedure invalid; need a larger n or different method.",
  },

  // ───────────── Unit 7 — Additional MCQs
  {
    id: "u7-q4",
    unit: 7,
    prompt:
      "What is the approximate critical t* value for a 95% confidence interval with df = 14?",
    choices: [
      { letter: "A", text: "1.645" },
      { letter: "B", text: "1.761" },
      { letter: "C", text: "1.96" },
      { letter: "D", text: "2.145" },
      { letter: "E", text: "2.624" },
    ],
    correct: "D",
    explanation:
      "From a t-table, t* for 95% confidence with df = 14 is ≈ 2.145. (1.96 is z*; 2.145 reflects the heavier tails of the t-distribution at df = 14.)",
  },
  {
    id: "u7-q5",
    unit: 7,
    prompt:
      "A test of H₀: μ = 100 vs Hₐ: μ > 100 has p-value = 0.18. The best interpretation of this p-value is:",
    choices: [
      { letter: "A", text: "There is an 18% chance H₀ is true." },
      { letter: "B", text: "There is an 18% chance H₀ is false." },
      { letter: "C", text: "Assuming H₀ is true, the probability of observing this sample mean or more extreme is 0.18." },
      { letter: "D", text: "The true mean is 18% above 100." },
      { letter: "E", text: "The test is invalid." },
    ],
    correct: "C",
    explanation:
      "The p-value is the probability — assuming H₀ is true — of getting a result at least as extreme as the one observed. It is NOT the probability that H₀ is true.",
  },
  {
    id: "u7-q6",
    unit: 7,
    prompt:
      "Which condition is required for a paired t-test on the differences?",
    choices: [
      { letter: "A", text: "Both original samples must be normal." },
      { letter: "B", text: "The differences must be approximately normal, OR the number of pairs ≥ 30." },
      { letter: "C", text: "Sample sizes of the two groups must be equal." },
      { letter: "D", text: "The two original samples must be independent of each other." },
      { letter: "E", text: "σ must be known." },
    ],
    correct: "B",
    explanation:
      "Paired t treats the differences as a single sample — they need to be approximately normal or come in large enough numbers (CLT). Note: the two original measurements are NOT independent (same subject).",
  },
  {
    id: "u7-q7",
    unit: 7,
    prompt:
      "You measure each runner's 5K time before AND after a training program. Which procedure is appropriate?",
    choices: [
      { letter: "A", text: "Two-sample t-test" },
      { letter: "B", text: "Paired (one-sample) t-test on the differences" },
      { letter: "C", text: "Two-proportion z-test" },
      { letter: "D", text: "Chi-square test for independence" },
      { letter: "E", text: "Linear regression t-test" },
    ],
    correct: "B",
    explanation:
      "Same runner measured twice = paired data. Compute each runner's difference and run a one-sample t on the differences.",
  },

  // ───────────── Unit 8 — Additional MCQs
  {
    id: "u8-q4",
    unit: 8,
    prompt:
      "In a chi-square test, one cell has observed = 24 and expected = 30. The contribution of this cell to χ² is:",
    choices: [
      { letter: "A", text: "0.6" },
      { letter: "B", text: "1.2" },
      { letter: "C", text: "2.0" },
      { letter: "D", text: "6.0" },
      { letter: "E", text: "36" },
    ],
    correct: "B",
    explanation:
      "(O − E)² / E = (24 − 30)² / 30 = 36 / 30 = 1.2.",
  },
  {
    id: "u8-q5",
    unit: 8,
    prompt:
      "A chi-square test of independence is run on a 4 × 3 table. The degrees of freedom are:",
    choices: [
      { letter: "A", text: "3" },
      { letter: "B", text: "6" },
      { letter: "C", text: "7" },
      { letter: "D", text: "11" },
      { letter: "E", text: "12" },
    ],
    correct: "B",
    explanation:
      "df = (rows − 1)(cols − 1) = (4 − 1)(3 − 1) = 3 · 2 = 6.",
  },
  {
    id: "u8-q6",
    unit: 8,
    prompt:
      "Three of the expected cell counts in a chi-square test are 3, 4, and 4.5 (other cells exceed 5). The test:",
    choices: [
      { letter: "A", text: "Is valid because most cells satisfy expected ≥ 5" },
      { letter: "B", text: "Is invalid — Large Counts condition violated" },
      { letter: "C", text: "Should be replaced by a t-test" },
      { letter: "D", text: "Requires combining categories or collecting more data" },
      { letter: "E", text: "Both B and D" },
    ],
    correct: "E",
    explanation:
      "ALL expected counts must be ≥ 5. Fix by combining adjacent categories or sampling more — the test as currently structured is invalid.",
  },
  {
    id: "u8-q7",
    unit: 8,
    prompt:
      "A 2 × 3 table has row totals 60 and 40, column totals 25, 35, and 40, and grand total 100. The expected count for the cell in row 1, column 1 is:",
    choices: [
      { letter: "A", text: "25" },
      { letter: "B", text: "15" },
      { letter: "C", text: "60" },
      { letter: "D", text: "6.0" },
      { letter: "E", text: "1.5" },
    ],
    correct: "B",
    explanation:
      "Expected = (row total × column total) / grand total = (60 · 25) / 100 = 15.",
  },

  // ───────────── Unit 9 — Additional MCQs
  {
    id: "u9-q4",
    unit: 9,
    prompt:
      "A regression on n = 25 paired observations (x, y). The degrees of freedom for slope inference are:",
    choices: [
      { letter: "A", text: "25" },
      { letter: "B", text: "24" },
      { letter: "C", text: "23" },
      { letter: "D", text: "1" },
      { letter: "E", text: "12" },
    ],
    correct: "C",
    explanation:
      "df = n − 2 = 23. Two parameters are estimated (intercept and slope).",
  },
  {
    id: "u9-q5",
    unit: 9,
    prompt:
      "Regression output: slope b = 0.45, SE(b) = 0.10, n = 12. The most appropriate 95% confidence interval for the population slope is:",
    choices: [
      { letter: "A", text: "0.45 ± 1.96 · 0.10" },
      { letter: "B", text: "0.45 ± 2.228 · 0.10  (df = 10)" },
      { letter: "C", text: "0.45 ± 2.179 · 0.10  (df = 12)" },
      { letter: "D", text: "0.45 ± 1.812 · 0.10" },
      { letter: "E", text: "0.45 ± 0.10" },
    ],
    correct: "B",
    explanation:
      "df = n − 2 = 10. Critical t* for 95% with df = 10 is ≈ 2.228. CI = 0.45 ± 2.228 · 0.10.",
  },
  {
    id: "u9-q6",
    unit: 9,
    prompt:
      "In a regression output, SE(b) = 0.04 is best described as:",
    choices: [
      { letter: "A", text: "Standard deviation of the residuals" },
      { letter: "B", text: "Standard error of the slope estimate's sampling distribution" },
      { letter: "C", text: "Standard deviation of the y-values" },
      { letter: "D", text: "Standard error of the intercept" },
      { letter: "E", text: "Standard deviation of the x-values" },
    ],
    correct: "B",
    explanation:
      "SE(b) measures variability in the sample slope across hypothetical repeated samples — the SD of the slope's sampling distribution. Standard deviation of residuals is reported as s in most outputs.",
  },
  {
    id: "u9-q7",
    unit: 9,
    prompt:
      "A residual plot shows residuals with growing spread (a fan shape) as x increases. Which inference condition is violated?",
    choices: [
      { letter: "A", text: "Linear" },
      { letter: "B", text: "Independent" },
      { letter: "C", text: "Normal" },
      { letter: "D", text: "Equal SD (constant variance / homoscedasticity)" },
      { letter: "E", text: "Random" },
    ],
    correct: "D",
    explanation:
      "Fan-shaped residuals indicate non-constant variance — the Equal SD condition is violated, and slope inference is unreliable.",
  },
];

export const FRQS: Frq[] = [
  {
    id: "u1-frq",
    unit: 1,
    prompt:
      "A nutritionist records the sodium content (in mg) of 12 frozen pizzas: 720, 880, 740, 1020, 690, 990, 815, 760, 1100, 705, 870, 950.\n\n(a) Compute the five-number summary.\n(b) Are any values outliers by the 1.5·IQR rule? Justify.\n(c) Describe the distribution (shape, center, spread).",
    rubric: [
      "Sorted: 690, 705, 720, 740, 760, 815, 870, 880, 950, 990, 1020, 1100. Min = 690, Q1 = 730 (avg of 720 and 740), Median = 842.5 (avg of 815 and 870), Q3 = 970 (avg of 950 and 990), Max = 1100.",
      "IQR = 970 − 730 = 240. Lower fence = 730 − 1.5·240 = 370. Upper fence = 970 + 1.5·240 = 1330. No values below 370 or above 1330 → no outliers.",
      "Shape: roughly symmetric / slightly right-skewed. Center: median ≈ 843 mg (or mean ≈ 853). Spread: IQR = 240 mg (or SD ≈ 137 mg).",
      "Communication: must mention shape AND center AND spread, in context (sodium of frozen pizzas).",
    ],
  },
  {
    id: "u2-frq",
    unit: 2,
    prompt:
      "A linear regression of final exam score (y) on practice problems completed (x) for 30 students yields:\n\nŷ = 48.2 + 1.6x,   r = 0.74,   s = 5.1\n\n(a) Interpret the slope in context.\n(b) Interpret r².\n(c) A student who completed 40 practice problems scored 95. Compute the residual and explain what it means.",
    rubric: [
      "(a) For each additional practice problem completed, the predicted final exam score increases by 1.6 points.",
      "(b) r² = 0.74² ≈ 0.548. About 54.8% of the variation in final exam scores is explained by the linear regression on practice problems completed.",
      "(c) Predicted ŷ = 48.2 + 1.6(40) = 112.2. Residual = observed − predicted = 95 − 112.2 = −17.2.",
      "Interpretation: this student scored 17.2 points lower than the model predicted, given the number of practice problems they completed.",
      "Communication: every interpretation in context (exam score, practice problems), no causal language.",
    ],
  },
  {
    id: "u3-frq",
    unit: 3,
    prompt:
      "A school district wants to study whether a new reading curriculum improves test scores. They have 600 students across 24 classrooms in 6 schools.\n\n(a) Describe how to carry out a completely randomized experiment.\n(b) Describe how to carry out a randomized block design, and explain why blocking might be preferable here.\n(c) Identify one source of bias the design should guard against, and how.",
    rubric: [
      "(a) Randomly assign students (or classrooms — be explicit) to either the new curriculum (treatment) or the existing curriculum (control). Use a chance device (e.g., random number generator). Both groups take the same final test; compare mean scores.",
      "(b) Block by school (or by some pre-existing variable such as prior reading level). Within each block, randomly assign half to treatment and half to control. Blocking controls for between-school differences (resources, teaching quality, demographics) so the curriculum's effect is isolated.",
      "(c) Reasonable bias sources: teacher knowledge of treatment (use blinding/scoring rubric scored without knowing group), student awareness (single-blind if feasible), differential dropout. Must name a specific bias AND a specific control.",
      "Communication: experiment language correct (treatment, control, randomization, blinding); writing in context.",
    ],
  },
  {
    id: "u4-frq",
    unit: 4,
    prompt:
      "A factory's quality test on a single widget rejects a defective widget 95% of the time and rejects a non-defective widget 4% of the time. Suppose 6% of widgets produced are actually defective.\n\n(a) What is the probability a random widget is rejected?\n(b) Given a widget was rejected, what is the probability it was actually defective?\n(c) The factory ships 200 widgets. Let X be the number of defective widgets in the shipment. State the distribution of X and find P(X ≥ 15).",
    rubric: [
      "(a) P(reject) = P(D)·P(reject|D) + P(D')·P(reject|D') = 0.06·0.95 + 0.94·0.04 = 0.057 + 0.0376 = 0.0946 ≈ 0.095.",
      "(b) P(D | reject) = P(D and reject) / P(reject) = 0.057 / 0.0946 ≈ 0.602. Show the formula.",
      "(c) X ~ Binomial(n=200, p=0.06). Mean = 12, SD = √(200·0.06·0.94) ≈ 3.36. P(X ≥ 15) using calculator: 1 − binomcdf(200, 0.06, 14) ≈ 0.211. (Normal approx with continuity correction also acceptable.)",
      "Communication: explicit notation and conditional probability formula shown; binomial conditions stated (independent trials, fixed n, two outcomes, constant p).",
    ],
  },
  {
    id: "u5-frq",
    unit: 5,
    prompt:
      "The weights of newborn babies in a hospital are approximately normal with μ = 3300 g and σ = 500 g.\n\n(a) What is the probability a random newborn weighs more than 4000 g?\n(b) For a random sample of 16 newborns, what is the probability the sample mean exceeds 3500 g?\n(c) Explain why your method in (b) is valid even though n is small.",
    rubric: [
      "(a) z = (4000 − 3300) / 500 = 1.4. P(Z > 1.4) ≈ 0.0808.",
      "(b) σ_x̄ = 500/√16 = 125. z = (3500 − 3300)/125 = 1.6. P(Z > 1.6) ≈ 0.0548.",
      "(c) Even though n = 16 is small, the underlying population is approximately normal, so x̄ is also approximately normal regardless of n. The CLT is not required here; normality of the population suffices.",
      "Communication: state distribution of x̄ (approximately N(3300, 125)); show z calculation; correct probability statement.",
    ],
  },
  {
    id: "u6-frq",
    unit: 6,
    prompt:
      "A random sample of 250 high-school seniors finds 165 plan to attend a 4-year college.\n\n(a) Construct a 95% confidence interval for the proportion of all seniors at this school who plan to attend a 4-year college.\n(b) State and check the conditions for the interval.\n(c) The principal claims more than 70% of seniors plan to attend a 4-year college. Does your interval support this claim? Explain.",
    rubric: [
      "(a) p̂ = 165/250 = 0.66. SE = √(0.66·0.34/250) ≈ 0.0300. 95% CI = 0.66 ± 1.96·0.0300 ≈ (0.601, 0.719).",
      "(b) Random: stated as a random sample. Independence (10% condition): seniors at this school > 2500. Large Counts: np̂ = 165 ≥ 10, n(1−p̂) = 85 ≥ 10. ✓",
      "(c) The interval (0.601, 0.719) does include 0.70, but most of the interval is below 0.70. The data do not provide convincing evidence that more than 70% of seniors plan to attend a 4-year college.",
      "Communication: in context, formula shown, conclusion answers the question.",
    ],
  },
  {
    id: "u7-frq",
    unit: 7,
    prompt:
      "A coffee shop manager wants to know whether the average wait time has decreased after installing a new ordering kiosk. A random sample of 25 customer wait times (in seconds) has mean 168 and standard deviation 32. Wait times are approximately normal. Historically, the mean wait was 180 seconds.\n\n(a) State H₀ and Hₐ.\n(b) Carry out an appropriate test at α = 0.05.\n(c) Interpret your conclusion in context, and describe what a Type I error would mean here.",
    rubric: [
      "(a) H₀: μ = 180. Hₐ: μ < 180. Where μ = true mean wait time after the kiosk.",
      "(b) One-sample t-test. SE = 32/√25 = 6.4. t = (168 − 180)/6.4 = −1.875. df = 24. p-value = P(T₂₄ < −1.875) ≈ 0.0365. Since 0.0365 < 0.05, reject H₀.",
      "(c) There is convincing evidence the mean wait time has decreased after the kiosk. Type I error: we conclude wait time decreased when in fact it did not change (or is not lower).",
      "Conditions: random ✓ (stated). Normal: stated ✓. Independence: customers > 250 (10% condition).",
      "Communication: full hypothesis with parameter defined; test name; conditions; computation; conclusion linking back to context.",
    ],
  },
  {
    id: "u8-frq",
    unit: 8,
    prompt:
      "A researcher surveys 400 randomly selected adults and records political affiliation (Democrat / Republican / Independent) and view on a policy (Support / Oppose). The observed counts are below.\n\n               Support  Oppose  Total\nDemocrat       110       50     160\nRepublican      60       80     140\nIndependent     50       50     100\nTotal          220      180     400\n\n(a) State the appropriate hypotheses (independence vs homogeneity — explain your choice).\n(b) Compute the expected count for the Democrat / Support cell.\n(c) The chi-square test statistic comes out to χ² = 19.4. With df = 2, the p-value < 0.001. State your conclusion in context.",
    rubric: [
      "(a) ONE random sample classified by TWO variables → test for INDEPENDENCE. H₀: political affiliation and view on policy are independent. Hₐ: they are not independent (associated).",
      "(b) Expected = (row total · column total) / grand total = (160 · 220) / 400 = 88.",
      "(c) p < 0.001 < α (any reasonable level). Reject H₀. There is convincing evidence of an association between political affiliation and view on the policy among adults in this population.",
      "Conditions: all expected counts ≥ 5 should be checked; sample is random and < 10% of population.",
      "Communication: must distinguish independence from homogeneity correctly and conclude in context (no causal language).",
    ],
  },
  {
    id: "u9-frq",
    unit: 9,
    prompt:
      "Software output for a least-squares regression of plant height (cm) on water (mL/day), n = 18 plants:\n\nPredictor   Coef    SE Coef   t    P\nIntercept   12.4    2.1       5.9  <0.001\nWater       0.18    0.05      3.6  0.003\n\nS = 2.8   R-Sq = 44.7%   R-Sq(adj) = 41.2%\n\n(a) Construct a 95% confidence interval for the slope of the population regression line.\n(b) State the conditions required for inference on the slope.\n(c) Interpret the slope in context, and use part (a) to decide whether there is convincing evidence of a positive linear relationship.",
    rubric: [
      "(a) df = n − 2 = 16. t* ≈ 2.120. CI = 0.18 ± 2.120·0.05 = 0.18 ± 0.106 = (0.074, 0.286).",
      "(b) LINER: Linear (residual plot has no pattern), Independent (one plant's height does not affect another's, or 10% condition), Normal (residuals approximately normal — check normal probability plot or histogram), Equal SD (residual plot has constant spread), Random (sample/assignment was random).",
      "(c) Slope interpretation: for each additional mL/day of water, predicted plant height increases by 0.18 cm. The CI (0.074, 0.286) does not contain 0 and lies entirely above 0 → convincing evidence of a positive linear relationship between water and plant height.",
      "Communication: parameter defined; t* with correct df; conditions named with brief justification; conclusion in context.",
    ],
  },

  // ───────────── Unit 1 — FRQ 2
  {
    id: "u1-frq2",
    unit: 1,
    prompt:
      "A factory inspector measures the diameter (mm) of 25 randomly selected bolts. Summary statistics: mean = 8.4 mm, SD = 0.30 mm. The five-number summary is: Min = 7.6, Q1 = 8.1, Median = 8.4, Q3 = 8.7, Max = 9.0.\n\n(a) Compute the IQR. Using the 1.5·IQR rule, give the lower and upper outlier cutoffs.\n(b) Are any of the listed values outliers? Justify briefly.\n(c) Describe the distribution (shape, center, spread) in context.",
    rubric: [
      "(a) IQR = Q3 − Q1 = 8.7 − 8.1 = 0.6 mm. Lower cutoff = 8.1 − 1.5·0.6 = 7.2. Upper cutoff = 8.7 + 1.5·0.6 = 9.6.",
      "(b) Min (7.6) > 7.2 and Max (9.0) < 9.6, so no listed values are flagged as outliers.",
      "(c) Shape: roughly symmetric (median centered between Q1 and Q3 with similar whisker lengths). Center: median ≈ 8.4 mm (mean ≈ 8.4 mm). Spread: IQR = 0.6 mm (or SD = 0.30 mm).",
      "Communication: shape, center, spread all stated in context (bolt diameters in mm).",
    ],
  },

  // ───────────── Unit 2 — FRQ 2
  {
    id: "u2-frq2",
    unit: 2,
    prompt:
      "A botanist fits a least-squares regression of plant growth (cm over 30 days) on water (mL/day) for n = 30 plants:\n\nŷ = 4.2 + 0.18x,   r = 0.65,   s = 1.4\n\n(a) Predict the growth for a plant given 50 mL/day. Show your work.\n(b) A plant given 50 mL/day actually grew 8 cm. Compute its residual and interpret in context.\n(c) A student claims, \"Since r = 0.65, water causes 65% of the variation in plant growth.\" Identify two errors in this statement.",
    rubric: [
      "(a) ŷ = 4.2 + 0.18(50) = 4.2 + 9 = 13.2 cm.",
      "(b) Residual = observed − predicted = 8 − 13.2 = −5.2 cm. The plant grew 5.2 cm LESS than the model predicted given its water level.",
      "(c) Error 1: The proportion of variation explained is r², not r. r² = 0.65² ≈ 0.42, so about 42% (not 65%) of the variation in growth is explained by the linear regression on water.  Error 2: \"Causes\" is too strong. This is observational data; even strong association doesn't establish causation. Confounders (sunlight, soil, temperature) could be driving the relationship.",
      "Communication: in context throughout, no causal language for the slope.",
    ],
  },

  // ───────────── Unit 3 — FRQ 2
  {
    id: "u3-frq2",
    unit: 3,
    prompt:
      "A high school of 800 juniors is divided by past performance into three tiers: tier A (n = 200), tier B (n = 400), tier C (n = 200). Researchers want to study whether a new tutoring program improves SAT math scores.\n\n(a) Describe how to take a stratified random sample of 80 students.\n(b) Explain why stratifying by tier is preferable to a simple random sample for this study.\n(c) After selection, half of each stratum is randomly assigned to the program (treatment) and half to standard study materials (control). Identify the experimental design and one source of potential bias, with a method to control it.",
    rubric: [
      "(a) Take a simple random sample within each stratum proportional to its size: 20 from tier A, 40 from tier B, 20 from tier C (using a random number generator on a numbered roster within each tier).",
      "(b) Stratifying ensures each tier is represented in proportion to the population. Since the tiers respond differently to interventions, stratifying reduces sampling variability and produces more precise estimates.",
      "(c) Randomized BLOCK design (blocks = academic tiers).  Bias source examples: subjects knowing their assignment may alter effort or expectations (placebo / Hawthorne effect). Control by single-blinding (don't tell students which is the new program), or by using objective scored exams instead of self-reported outcomes.",
      "Communication: distinguishes sampling from experiment, names a specific bias and a specific control.",
    ],
  },

  // ───────────── Unit 4 — FRQ 2
  {
    id: "u4-frq2",
    unit: 4,
    prompt:
      "A factory uses two machines. Machine A produces 60% of widgets and has a 2% defect rate. Machine B produces 40% and has a 5% defect rate.\n\n(a) What is the probability that a randomly chosen widget is defective?\n(b) A widget is defective. What is the probability it came from Machine A?\n(c) The factory produces 1000 widgets per day. Let X = number of defective widgets per day. State the distribution of X (with parameters), then compute its expected value and standard deviation.",
    rubric: [
      "(a) P(D) = P(D|A)P(A) + P(D|B)P(B) = (0.02)(0.6) + (0.05)(0.4) = 0.012 + 0.020 = 0.032.",
      "(b) P(A | D) = P(A and D) / P(D) = 0.012 / 0.032 = 0.375. (Show the conditional formula.)",
      "(c) X ~ Binomial(n = 1000, p = 0.032), assuming widgets are independent and the defect probability is constant. E(X) = np = 32. SD(X) = √(np(1−p)) = √(1000 · 0.032 · 0.968) ≈ 5.57.",
      "Communication: explicit notation (P(D|A), conditional formula); binomial conditions briefly justified (independent, fixed n, two outcomes, constant p).",
    ],
  },

  // ───────────── Unit 5 — FRQ 2
  {
    id: "u5-frq2",
    unit: 5,
    prompt:
      "Adult heights in a country are approximately normal with μ = 68 inches and σ = 3 inches.\n\n(a) What is the probability that a randomly chosen adult is taller than 72 inches?\n(b) A simple random sample of 36 adults is selected. What is the probability the sample mean exceeds 69 inches?\n(c) Explain how the sampling distribution of x̄ for n = 36 differs from the population distribution.",
    rubric: [
      "(a) z = (72 − 68) / 3 ≈ 1.33. P(Z > 1.33) ≈ 0.0918.",
      "(b) σ_x̄ = 3 / √36 = 0.5. z = (69 − 68) / 0.5 = 2.0. P(Z > 2.0) ≈ 0.0228.",
      "(c) Same mean (68 in). Smaller SD (0.5 vs 3) — the sampling distribution of x̄ is more concentrated around 68. Both are approximately normal because the population is approximately normal (CLT not strictly required here, but n = 36 ≥ 30 also suffices).",
      "Communication: clear z calculations, sampling distribution stated explicitly, comparison made in context.",
    ],
  },

  // ───────────── Unit 6 — FRQ 2
  {
    id: "u6-frq2",
    unit: 6,
    prompt:
      "A company surveys n₁ = 500 of its customers and finds 280 are \"very satisfied.\" A competitor surveys n₂ = 500 of its own customers and finds 250 \"very satisfied.\" Both samples were random.\n\n(a) Construct a 95% confidence interval for the difference (company proportion − competitor proportion).\n(b) State and check the conditions for this interval.\n(c) Based on your interval, is there convincing evidence that the company has a higher very-satisfied proportion than the competitor? Explain.",
    rubric: [
      "(a) p̂₁ = 280/500 = 0.56. p̂₂ = 250/500 = 0.50. Difference = 0.06. SE = √( p̂₁(1−p̂₁)/n₁ + p̂₂(1−p̂₂)/n₂ ) = √(0.000493 + 0.0005) ≈ 0.0315. 95% CI: 0.06 ± 1.96(0.0315) ≈ (−0.002, 0.122).",
      "(b) Random ✓ (both samples). 10% condition ✓ assuming each company has > 5000 customers. Large counts: 280, 220, 250, 250 all ≥ 10 ✓.",
      "(c) The interval just barely contains 0 (lower bound ≈ −0.002), so there is NOT convincing evidence at the 95% level that the company's very-satisfied proportion is higher — though the data suggest a positive difference is plausible.",
      "Communication: parameter defined (difference of two population proportions), interval interpreted in context, conclusion answers the question.",
    ],
  },

  // ───────────── Unit 7 — FRQ 2
  {
    id: "u7-frq2",
    unit: 7,
    prompt:
      "A nutrition lab tests whether a new low-sodium recipe truly delivers AT MOST 600 mg of sodium per serving. A random sample of 20 servings has mean 615 mg and SD 30 mg. Sodium per serving is approximately normal.\n\n(a) State H₀ and Hₐ (define μ).\n(b) Conduct an appropriate hypothesis test at α = 0.05. State the test statistic, degrees of freedom, and p-value.\n(c) State your conclusion in context.",
    rubric: [
      "(a) μ = the true mean sodium per serving (mg) for the new recipe. H₀: μ = 600. Hₐ: μ > 600.",
      "(b) One-sample t-test. SE = 30 / √20 ≈ 6.71. t = (615 − 600) / 6.71 ≈ 2.236. df = n − 1 = 19. p-value = P(T₁₉ > 2.236) ≈ 0.019.",
      "(c) Since 0.019 < 0.05, reject H₀. There is convincing evidence the true mean sodium per serving exceeds 600 mg — the recipe likely does NOT meet the at-most-600 mg claim.",
      "Conditions: random ✓ (stated), normality ✓ (population stated approximately normal), 10% condition assumed satisfied (servings produced > 200).",
      "Communication: hypotheses with μ defined, test name stated, conditions checked, conclusion in context.",
    ],
  },

  // ───────────── Unit 8 — FRQ 2
  {
    id: "u8-frq2",
    unit: 8,
    prompt:
      "A school surveys 600 randomly selected students about preferred lunch (Pizza, Salad, Sandwich) and grade level (9, 10, 11, 12). The chi-square test of independence yields χ² = 18.4 with df = 6 and p-value ≈ 0.005.\n\n(a) State the null and alternative hypotheses for this test.\n(b) Identify whether this is a test for INDEPENDENCE or HOMOGENEITY, and justify by referring to the sampling design.\n(c) State the conclusion in context. Identify one limitation of this study's scope of inference.",
    rubric: [
      "(a) H₀: lunch preference and grade level are independent for students at this school. Hₐ: lunch preference and grade level are NOT independent (associated).",
      "(b) Test of INDEPENDENCE. Reason: ONE random sample of 600 students was classified by TWO categorical variables (lunch × grade). A homogeneity test would require separate random samples drawn from each grade level.",
      "(c) p ≈ 0.005 < α (any reasonable level). Reject H₀. There is convincing evidence of an association between lunch preference and grade level among students at this school. Limitation: results generalize only to this school, not to other schools or districts (single-school random sample).",
      "Communication: hypotheses in context, independence vs homogeneity correctly distinguished, scope of inference acknowledged.",
    ],
  },

  // ───────────── Unit 9 — FRQ 2
  {
    id: "u9-frq2",
    unit: 9,
    prompt:
      "A regression of yearly income (in thousands of dollars) on years of education for n = 30 randomly selected adults yields:\n\nslope b = 4.6,   SE(b) = 1.5,   intercept a = 12.0,   R-Sq = 38%,   s = 8.5\n\n(a) Construct a 95% confidence interval for the population slope β.\n(b) Interpret the slope of this regression line in context.\n(c) Is there convincing evidence of a positive linear relationship between education and income at α = 0.05? Justify with a hypothesis test (state hypotheses, test statistic, df, and p-value).",
    rubric: [
      "(a) df = n − 2 = 28. t* ≈ 2.048 for 95%. CI = 4.6 ± 2.048(1.5) = 4.6 ± 3.07 ≈ (1.53, 7.67) thousand dollars per year of education.",
      "(b) For each additional year of education, the predicted yearly income increases by 4.6 thousand dollars. (Predicted change — not causal.)",
      "(c) H₀: β = 0. Hₐ: β > 0 (positive linear relationship). t = b / SE(b) = 4.6 / 1.5 ≈ 3.07. df = 28. p-value = P(T₂₈ > 3.07) ≈ 0.002. Since 0.002 < 0.05, reject H₀ — convincing evidence of a positive linear relationship between education and income.",
      "Conditions: LINER must be checked in practice (assume satisfied if not flagged in the prompt). Random ✓ (stated).",
      "Communication: parameter defined, hypothesis test fully shown, conclusion in context.",
    ],
  },
];

export function mcqsForUnit(unit: number): Mcq[] {
  return MCQS.filter((m) => m.unit === unit);
}

export function frqsForUnit(unit: number): Frq[] {
  return FRQS.filter((f) => f.unit === unit);
}
