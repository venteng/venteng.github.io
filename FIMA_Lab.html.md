--- 
layout: default
title: FIMA Lab
--- 

<!-- topbar:begin — written by src/ref_site_topbar.py; do not edit by hand -->
<div style="position:fixed;top:10px;left:10px;z-index:1000;display:flex;gap:8px;font-size:14px;"><a href="https://venteng.github.io/FIMA_Lab-zh.html" style="background:#fff;color:#155799;padding:6px 12px;border-radius:6px;font-weight:600;text-decoration:none;box-shadow:0 1px 4px rgba(0,0,0,.35);">中文</a><a href="https://venteng.github.io" style="background:#fff;color:#155799;padding:6px 12px;border-radius:6px;font-weight:600;text-decoration:none;box-shadow:0 1px 4px rgba(0,0,0,.35);">🏠 Home</a></div>
<style>.page-header{padding-top:3.75rem !important;}</style>
<!-- topbar:end -->

<div class="fl">
<link rel="stylesheet" href="/lab/fima-lab.css">
<div class="fl-hero">
<canvas id="fl-mc" aria-hidden="true"></canvas>
<div class="in">
<img class="logo" src="/lab/FIMA-Lab-square.svg" alt="FIMA Lab logo">
<div>
<h2>Data in. Honest answers out.</h2>
<p class="quip">We simulate ten thousand futures before lunch, then pick the honest one.</p>
</div>
</div>
<p class="intro">Welcome to FIMA Lab. Founded by Prof. Huei-Wen Teng in 2010 and now based at National Yang Ming Chiao Tung University, Taiwan, we bring together statistics, machine learning, financial engineering, and FinTech to turn data into practical, evidence-based answers. We publish with collaborators around the world, mentor students, and work with industry on real problems. Researchers, students, and companies are all welcome.</p>
<div class="fl-btns"><a href="#research">🔬 Our research</a><a href="#join">🚀 Join us</a><a href="mailto:hwteng@nycu.edu.tw">✉️ hwteng@nycu.edu.tw</a></div>
</div>
<h3 class="sec" id="research">Our research, in four pillars</h3>
<p class="lead">Lab members collaborate across them. Each picture replays one of our results, live, on simulated data.</p>
<div class="fl-grid">
<div class="fl-card">
<svg class="viz" id="fl-v1" viewBox="0 0 300 140" role="img" aria-label="the approval cutoff moves from the most accurate point to the most profitable one. Dot size = loan size; red = default."></svg>
<p class="cap">Live: the approval cutoff moves from the most accurate point to the most profitable one. Dot size = loan size; red = default.</p>
<h4>1. Explainable AI &amp; FinTech</h4>
<p class="q">Black boxes belong in magic shows, not in banks.</p>
<p>Banks want models that win; regulators want models that explain. We deliver both. Our transparent credit scorecards rival XGBoost while every decision stays readable, ready for the EU AI Act. We also train models to maximize the lender’s profit, not just accuracy, with a cost for each borrower. Lenders keep the profit; borrowers get a reason.</p>
<div class="now"><b>Current research</b>💡 A transparent scorecard when profit and cost matter<br>💡 Graph neural networks<br>💡 Credit scoring and fraud detection</div>
<p class="now">🎤 Talk: "Profit, Not Accuracy: Direct Utility Maximization with Borrower-Specific Costs in Credit Scoring", <a href="https://digital-ai-finance.github.io/digital-finance-supervision/#abs-teng">Digital Finance for Supervision</a>, European Central Bank, Frankfurt, 30 November 2026 · <a href="https://venteng.github.io/slides/20261130-TEN-CHE-profit-credit-scoring.pdf">slides (pdf)</a></p>
</div>
<div class="fl-card">
<svg class="viz" id="fl-v2" viewBox="0 0 300 140" role="img" aria-label="30-minute Bitcoin volatility. When news 📰 breaks, the green forecast reads it; the blue one sees only market data."></svg>
<p class="cap">Live: 30-minute Bitcoin volatility. When news 📰 breaks, the green forecast reads it; the blue one sees only market data.</p>
<h4>2. Trading &amp; Portfolio Management</h4>
<p class="q">We forecast asset returns. Asset returns do not always listen.</p>
<p>Markets speak in prices, news and financial statements. We listen to all three. Our neural networks read financial news to forecast Bitcoin volatility every 30 minutes; GPT-4o mini turns financial statements into written reports that sharpen earnings forecasts. Cutting noisy signals lifted a Bitcoin strategy’s Sharpe ratio from 1.12 to 1.50. Then we turn forecasts into portfolios: risk parity and crypto index tracking.</p>
<div class="now"><b>Current research</b>💡 Return, volatility, and variance forecasts<br>💡 Accuracy versus profit in trading and portfolio management</div>
</div>
<div class="fl-card">
<svg class="viz" id="fl-v3" viewBox="0 0 300 140" role="img" aria-label="daily Bitcoin returns with sudden jumps (orange). The red line is the 99% Value-at-Risk; it widens right after a jump. Circles = losses beyond it."></svg>
<p class="cap">Live: daily Bitcoin returns with sudden jumps (orange). The red line is the 99% Value-at-Risk; it widens right after a jump. Circles = losses beyond it.</p>
<h4>3. Financial Market Risk Management</h4>
<p class="q">We study the tails, so you can sleep at night.</p>
<p>In a crash, the average does not matter; the tail does. We measure how much a bank can lose on a one-in-a-hundred bad day, with Value-at-Risk and Expected Shortfall, as the Basel rules require. For Bitcoin, our model with stochastic volatility and jumps forecasts tail risk better than GARCH-type benchmarks. Our importance sampling computes tail losses faster. We also map the risks and rules of digital assets.</p>
<div class="now"><b>Current research</b>💡 VaR and expected shortfall<br>💡 Resilience of the semiconductor supply chain<br>💡 An early warning system for the financial markets</div>
</div>
<div class="fl-card">
<svg class="viz" id="fl-v4" viewBox="0 0 300 140" role="img" aria-label="pricing a far out-of-the-money option. Plain Monte Carlo rarely reaches the strike; importance sampling steers paths there, then reweights them. Same cost, a much smaller error."></svg>
<p class="cap">Live: pricing a far out-of-the-money option. Plain Monte Carlo rarely reaches the strike; importance sampling steers paths there, then reweights them. Same cost, a much smaller error.</p>
<h4>4. Financial Derivatives Pricing</h4>
<p class="q">Pricing and hedging options, one random path at a time.</p>
<p>An option’s price is an average over thousands of possible futures. We make that average faster and sharper. Our importance sampling steers simulation toward the rare paths that matter; our unbiased Greeks measure risk even when payoffs jump; our stochastic-volatility models hedge Bitcoin options on Deribit. Fast enough for a trading desk, rigorous enough for a referee.</p>
<div class="now"><b>Current research</b>💡 Pricing non-existent options from existing options<br>💡 Pricing kernels among markets<br>💡 Modeling in insurance: Mortality and lapse modeling</div>
</div>
</div>
<h3 class="sec" id="industry">Industry partners? Bring us a problem.</h3>
<ul class="fl-join">
<li><span class="ic">💳</span><span><b>Credit scoring:</b> transparent scorecards that also count the profit.</span></li>
<li><span class="ic">📊</span><span><b>Portfolio management:</b> forecasts from prices, news and statements, turned into portfolios.</span></li>
<li><span class="ic">🪙</span><span><b>Crypto-asset risk:</b> tail risk, Value-at-Risk and Expected Shortfall under the Basel rules.</span></li>
<li><span class="ic">🛡️</span><span><b>Derivatives hedging:</b> fast, accurate Monte Carlo pricing and hedging.</span></li>
<li><span class="ic">✉️</span><span>Write to us: <a href="mailto:hwteng@nycu.edu.tw">hwteng@nycu.edu.tw</a></span></li>
</ul>
<h3 class="sec" id="join">Interested in joining? Let’s make an impact together!</h3>
<ul class="fl-join">
<li><span class="ic">📘</span><span>Take my <i>Machine Learning &amp; FinTech</i> course. It builds the skills our research uses; highly recommended.</span></li>
<li><span class="ic">🗓️</span><span>You <b>MUST</b> attend the weekly lab meeting, Wednesday afternoon. Bring questions; snacks are likely.</span></li>
<li><span class="ic">🧭</span><span>From another department? Review the suggested <a href="https://imf.nycu.edu.tw/imf/ch/app/artwebsite/view?module=artwebsite&amp;id=5997&amp;serno=b1153a31-aa1c-46a2-8205-b611f9cffa7c">course plan</a> for a solid base in finance.</span></li>
<li><span class="ic">✉️</span><span>Email me your transcript, statement of purpose, and CV: <a href="mailto:hwteng@nycu.edu.tw">hwteng@nycu.edu.tw</a></span></li>
</ul>
<p style="margin-top:1.2rem">📚 Our publications: <a href="https://venteng.github.io/Publication.html">Publications</a></p>
</div>

<script src="/lab/fima-lab.js"></script>

---

🏠 [Back Home](https://venteng.github.io)
