---
layout: default
title: FIMA Lab
---

<!-- topbar:begin — written by src/ref_site_topbar.py; do not edit by hand -->
<div style="position:fixed;top:10px;left:10px;z-index:1000;display:flex;gap:8px;font-size:14px;"><a href="https://venteng.github.io/FIMA_Lab.html" style="background:#fff;color:#155799;padding:6px 12px;border-radius:6px;font-weight:600;text-decoration:none;box-shadow:0 1px 4px rgba(0,0,0,.35);">English</a><a href="https://venteng.github.io/index-zh.html" style="background:#fff;color:#155799;padding:6px 12px;border-radius:6px;font-weight:600;text-decoration:none;box-shadow:0 1px 4px rgba(0,0,0,.35);">🏠 首頁</a></div>
<style>.page-header{padding-top:3.75rem !important;}</style>
<!-- topbar:end -->

<div class="fl" data-lang="zh">
<link rel="stylesheet" href="/lab/fima-lab.css">
<div class="fl-hero">
<canvas id="fl-mc" aria-hidden="true"></canvas>
<div class="in">
<img class="logo" src="/lab/FIMA-Lab-square.svg" alt="FIMA Lab 標誌">
<div>
<h2>讓資料說實話。</h2>
<p class="quip">午餐前先模擬一萬種未來，再挑出最誠實的那一個。</p>
</div>
</div>
<p class="intro">歡迎來到 FIMA Lab！本實驗室由鄧惠文教授於 2010 年創立，現設於國立陽明交通大學。我們結合統計、機器學習、財務工程與金融科技，將資料轉化為實用、有實證依據的答案。我們與世界各地的學者合作發表研究、培育學生，並與業界攜手解決實際問題。誠摯歡迎研究人員、同學與企業與我們聯繫。</p>
<div class="fl-btns"><a href="#research">🔬 研究領域</a><a href="#join">🚀 加入我們</a><a href="mailto:hwteng@nycu.edu.tw">✉️ hwteng@nycu.edu.tw</a></div>
</div>
<h3 class="sec" id="research">我們的研究：四大領域</h3>
<p class="lead">成員跨領域合作。每張圖都以模擬資料，即時重現我們的一項研究成果。</p>
<div class="fl-grid">
<div class="fl-card">
<svg class="viz" id="fl-v1" viewBox="0 0 300 140" role="img" aria-label="核貸門檻從「最準確」移到「最賺錢」。圓點大小 = 貸款金額；紅色 = 違約。"></svg>
<p class="cap">動態：核貸門檻從「最準確」移到「最賺錢」。圓點大小 = 貸款金額；紅色 = 違約。</p>
<h4>1. 可解釋 AI 與金融科技</h4>
<p class="q">黑盒子留給魔術表演，別留給銀行。</p>
<p>銀行要模型會贏，監理機關要模型講得清楚，我們兩者兼顧。我們的透明信用評分卡，表現可與 XGBoost 匹敵，每個決策都看得懂，符合歐盟 AI 法案的要求。我們也讓模型直接追求放款人的獲利，而不只是準確度，並為每位借款人設定各自的成本。放款人賺到利潤，借款人得到理由。</p>
<div class="now"><b>目前研究主題</b>💡 兼顧獲利與成本的透明信用評分卡<br>💡 圖神經網路<br>💡 信用評分與詐欺偵測</div>
<p class="now">🎤 演講：〈Profit, Not Accuracy: Direct Utility Maximization with Borrower-Specific Costs in Credit Scoring〉，<a href="https://digital-ai-finance.github.io/digital-finance-supervision/#abs-teng">Digital Finance for Supervision</a>，歐洲中央銀行，法蘭克福，2026 年 11 月 30 日 · <a href="https://venteng.github.io/slides/20261130-TEN-CHE-profit-credit-scoring.pdf">投影片 (pdf)</a></p>
</div>
<div class="fl-card">
<svg class="viz" id="fl-v2" viewBox="0 0 300 140" role="img" aria-label="比特幣 30 分鐘波動度。新聞 📰 一出現，綠線讀進新聞修正預測；藍線只看市場資料。"></svg>
<p class="cap">動態：比特幣 30 分鐘波動度。新聞 📰 一出現，綠線讀進新聞修正預測；藍線只看市場資料。</p>
<h4>2. 交易與投資組合管理</h4>
<p class="q">我們預測 asset return，但 asset return 不一定聽話。</p>
<p>市場透過價格、新聞與財務報表說話，我們三者都聽。我們的神經網路閱讀財經新聞，每 30 分鐘預測一次比特幣波動度；GPT-4o mini 把財務報表寫成文字報告，讓盈餘預測更準。剔除雜訊訊號後，一個比特幣交易策略的夏普比率從 1.12 提升到 1.50。最後，我們把預測化為投資組合：風險平價與加密貨幣指數追蹤。</p>
<div class="now"><b>目前研究主題</b>💡 報酬、波動度與變異數預測<br>💡 交易與投資組合管理中的準確度與獲利</div>
</div>
<div class="fl-card">
<svg class="viz" id="fl-v3" viewBox="0 0 300 140" role="img" aria-label="比特幣日報酬與突發跳躍（橘色）。紅線是 99% 風險值，跳躍後隨即放寬；圓圈 = 超過風險值的損失。"></svg>
<p class="cap">動態：比特幣日報酬與突發跳躍（橘色）。紅線是 99% 風險值，跳躍後隨即放寬；圓圈 = 超過風險值的損失。</p>
<h4>3. 金融市場風險管理</h4>
<p class="q">我們研究尾端，讓您晚上睡得安穩。</p>
<p>市場崩跌時，重要的不是平均，而是尾端。我們依巴塞爾規範，以風險值（VaR）與預期損失（ES）衡量銀行在「百日一遇」的壞日子裡可能損失多少。對比特幣，我們結合隨機波動與跳躍的模型，尾端風險預測勝過 GARCH 類模型；我們的重要性抽樣讓尾端損失算得更快。我們也剖析數位資產的風險與監理。</p>
<div class="now"><b>目前研究主題</b>💡 風險值（VaR）與預期損失（ES）<br>💡 半導體供應鏈的韌性<br>💡 金融市場預警系統</div>
</div>
<div class="fl-card">
<svg class="viz" id="fl-v4" viewBox="0 0 300 140" role="img" aria-label="為深價外選擇權定價。一般蒙地卡羅很少碰到履約價；重要性抽樣把路徑導向那裡，再加權修正。同樣的計算量，誤差小很多。"></svg>
<p class="cap">動態：為深價外選擇權定價。一般蒙地卡羅很少碰到履約價；重要性抽樣把路徑導向那裡，再加權修正。同樣的計算量，誤差小很多。</p>
<h4>4. 衍生性金融商品定價</h4>
<p class="q">一條隨機路徑接一條，替選擇權定價與避險。</p>
<p>選擇權的價格，是成千上萬種可能未來的平均，我們讓這個平均算得更快、更準。重要性抽樣把模擬導向關鍵的罕見路徑；不偏的 Greeks 即使報酬不連續也能衡量風險；隨機波動度模型為 Deribit 比特幣選擇權避險。快得足以上交易台，嚴謹得足以過審稿人。</p>
<div class="now"><b>目前研究主題</b>💡 由現有選擇權為不存在的選擇權定價<br>💡 跨市場的定價核（pricing kernel）<br>💡 保險建模：死亡率與解約率建模</div>
</div>
</div>
<h3 class="sec" id="industry">業界夥伴？帶著您的問題來找我們！</h3>
<ul class="fl-join">
<li><span class="ic">💳</span><span><b>信用評分：</b>透明、同時算進獲利的評分卡。</span></li>
<li><span class="ic">📊</span><span><b>投資組合管理：</b>從價格、新聞與財務報表預測，再化為投資組合。</span></li>
<li><span class="ic">🪙</span><span><b>加密資產風險：</b>巴塞爾規範下的尾端風險、風險值與預期損失。</span></li>
<li><span class="ic">🛡️</span><span><b>衍生性金融商品避險：</b>快速、準確的蒙地卡羅定價與避險。</span></li>
<li><span class="ic">✉️</span><span>歡迎來信洽談：<a href="mailto:hwteng@nycu.edu.tw">hwteng@nycu.edu.tw</a></span></li>
</ul>
<h3 class="sec" id="join">想加入我們？一起創造影響力！</h3>
<ul class="fl-join">
<li><span class="ic">📘</span><span>建議您修習我的 <i>Machine Learning &amp; FinTech</i> 課程，培養研究所需的能力。</span></li>
<li><span class="ic">🗓️</span><span><b>務必</b>參加每週三下午的實驗室會議。帶著問題來，點心通常有。</span></li>
<li><span class="ic">🧭</span><span>若您來自其他系所，建議參考<a href="https://imf.nycu.edu.tw/imf/ch/app/artwebsite/view?module=artwebsite&amp;id=5997&amp;serno=b1153a31-aa1c-46a2-8205-b611f9cffa7c">修課規劃</a>，打好財務金融的基礎。</span></li>
<li><span class="ic">✉️</span><span>歡迎來信，並附上成績單、讀書計畫與履歷：<a href="mailto:hwteng@nycu.edu.tw">hwteng@nycu.edu.tw</a></span></li>
</ul>
<p style="margin-top:1.2rem">📚 研究成果：<a href="https://venteng.github.io/Publication.html">論文列表</a></p>
</div>

<script src="/lab/fima-lab.js"></script>

---

🏠 [回首頁](https://venteng.github.io/index-zh.html)
