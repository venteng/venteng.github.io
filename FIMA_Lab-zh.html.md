---
layout: default
title: FIMA Lab
---

<div class="fl ff fi" data-lang="zh">
<link rel="stylesheet" href="/lab/fima-home.css">
<link rel="stylesheet" href="/lab/fima-front.css">
<link rel="stylesheet" href="/lab/fima-inner.css">
<div class="ff-top"><div class="ff-w">
<a class="ff-me" href="https://venteng.github.io/index-zh.html">鄧惠文<span>Huei-Wen Teng</span></a>
<div class="fh-nav"><a href="https://venteng.github.io/index-zh.html">首頁</a><a class="here" href="https://venteng.github.io/FIMA_Lab-zh.html"><img src="/lab/FIMA-Lab-square.svg" alt="">FIMA Lab</a><a href="https://venteng.github.io/Students-zh.html">實驗室成員</a><a href="https://venteng.github.io/Publication.html">論文列表</a><a href="https://venteng.github.io/Teaching-zh.html">教學</a><a class="lang" href="https://venteng.github.io/FIMA_Lab.html">English</a></div>
</div></div>
<div class="ff-hero fi-hero"><div class="ff-w ff-g fi-g">
<div>
<h1>FIMA Lab</h1>
<p class="fi-tag">讓資料說實話。</p>
<p class="fi-quip">午餐前先模擬一萬種未來，再挑出最誠實的那一個。</p>
<p class="ff-lede">歡迎來到 FIMA Lab！本實驗室由鄧惠文教授於 2010 年創立，現設於國立陽明交通大學。我們結合統計、機器學習、財務工程與金融科技，將資料轉化為實用、有實證依據的答案。我們與世界各地的學者合作發表研究、培育學生，並與業界攜手解決實際問題。誠摯歡迎研究人員、同學與企業與我們聯繫。</p>
<div class="fi-jump"><a href="#research">研究領域</a><a href="#industry">產學合作</a><a href="#join">加入我們</a><a href="mailto:hwteng@nycu.edu.tw">hwteng@nycu.edu.tw</a></div>
</div>
<img class="fi-logo" src="/lab/FIMA-Lab-square.svg" alt="FIMA Lab 標誌">
</div></div>
<div class="ff-sec fi-wide" id="research"><div class="ff-w">
<div class="ff-lab"><div class="ff-n">01</div><h2>我們的研究：三大領域</h2><p>成員跨領域合作。每張圖都以模擬資料，即時重現我們的一項研究成果。</p></div>
<div class="ff-cards fi-pillars">
<div class="fl-card">
<svg class="viz" id="fl-v1" viewBox="0 0 300 140" role="img" aria-label="核貸門檻從「最準確」移到「最賺錢」。圓點大小 = 貸款金額；紅色 = 違約。"></svg>
<p class="cap">動態：核貸門檻從「最準確」移到「最賺錢」。圓點大小 = 貸款金額；紅色 = 違約。</p>
<h4>I. 可解釋 AI 與金融科技</h4>
<p class="q"><b>打開 AI 黑盒子。</b>黑盒子留給魔術表演，別留給銀行。</p>
<p>銀行要模型會贏，監理機關要模型講得清楚，我們兩者兼顧。我們的透明信用評分卡，表現可與 XGBoost 匹敵，每個決策都看得懂，符合歐盟 AI 法案的要求。我們也讓模型直接追求放款人的獲利，而不只是準確度，並為每位借款人設定各自的成本。放款人賺到利潤，借款人得到理由。</p>
<div class="now"><b>目前研究主題</b>💡 兼顧獲利與成本的透明信用評分卡<br>💡 圖神經網路<br>💡 信用評分與詐欺偵測</div>
<p class="now">🎤 演講：〈Profit, Not Accuracy: Direct Utility Maximization with Borrower-Specific Costs in Credit Scoring〉，<a href="https://digital-ai-finance.github.io/digital-finance-supervision/#abs-teng">Digital Finance for Supervision</a>，歐洲中央銀行，法蘭克福，2026 年 11 月 30 日 · <a href="https://venteng.github.io/slides/20261130-TEN-CHE-profit-credit-scoring.pdf">投影片 (pdf)</a></p>
</div>
<div class="fl-card">
<svg class="viz" id="fl-v2" viewBox="0 0 300 140" role="img" aria-label="比特幣 30 分鐘波動度。新聞 📰 一出現，綠線讀進新聞修正預測；藍線只看市場資料。"></svg>
<p class="cap">動態：比特幣 30 分鐘波動度。新聞 📰 一出現，綠線讀進新聞修正預測；藍線只看市場資料。</p>
<h4>II. 交易與投資組合管理</h4>
<p class="q"><b>聽懂市場。</b>我們預測資產報酬，但資產報酬不一定聽話。</p>
<p>市場透過價格、新聞與財務報表說話，我們三者都聽。我們的神經網路閱讀財經新聞，每 30 分鐘預測一次比特幣波動度；GPT-4o mini 把財務報表寫成文字報告，讓盈餘預測更準。剔除雜訊訊號後，一個比特幣交易策略的夏普比率從 1.12 提升到 1.50。最後，我們把預測化為投資組合：風險平價與加密貨幣指數追蹤。</p>
<div class="now"><b>目前研究主題</b>💡 報酬、波動度與變異數預測<br>💡 交易與投資組合管理中的準確度與獲利</div>
</div>
<div class="fl-card">
<svg class="viz" id="fl-v5" viewBox="0 0 300 140" role="img" aria-label="波動隨機變化、帶有突發跳躍（橘點）的價格路徑。每跑完一條，連同 39 條看不見的路徑，把報酬放進右側直方圖；最差的 1%（橘色）決定 99% 風險值。"></svg>
<p class="cap">動態：波動隨機變化、帶有突發跳躍（橘點）的價格路徑。每跑完一條，連同 39 條看不見的路徑，把報酬放進右側直方圖；最差的 1%（橘色）決定 99% 風險值。</p>
<h4>III. 風險管理與衍生性金融商品</h4>
<p class="q"><b>馴服尾端風險。</b>我們替選擇權定價、避險，也研究尾端，讓您晚上睡得安穩。</p>
<p>市場崩跌時，重要的不是平均，而是尾端。我們依巴塞爾規範，以風險值（VaR）與預期損失（ES）衡量「百日一遇」的壞日子；對比特幣，我們的跳躍模型勝過 GARCH 類模型。同一套蒙地卡羅引擎也為選擇權定價與避險：重要性抽樣把模擬導向關鍵的罕見事件，不偏的 Greeks 即使報酬跳動也站得住。快得足以上交易台，嚴謹得足以過審稿人。</p>
<div class="now"><b>目前研究主題</b>💡 風險值（VaR）與預期損失（ES）<br>💡 半導體供應鏈的韌性<br>💡 金融市場預警系統<br>💡 由現有選擇權為不存在的選擇權定價<br>💡 跨市場的定價核（pricing kernel）<br>💡 保險建模：死亡率與解約率建模</div>
</div>
</div>
</div></div>
<div class="ff-sec" id="industry"><div class="ff-w">
<div class="ff-lab"><div class="ff-n">02</div><h2>業界夥伴？帶著您的問題來找我們！</h2></div>
<ul class="fl-join">
<li><span class="ic">💳</span><span><b>I. 可解釋 AI 與金融科技：</b>監理機關看得懂、同時算進獲利的信用評分與 AI 模型。</span></li>
<li><span class="ic">📊</span><span><b>II. 交易與投資組合管理：</b>從價格、新聞與財務報表預測，再化為交易策略與投資組合。</span></li>
<li><span class="ic">🛡️</span><span><b>III. 風險管理與衍生性金融商品：</b>巴塞爾規範下的風險值與預期損失，以及快速的蒙地卡羅定價與避險，適用於各類資產。</span></li>
<li><span class="ic">✉️</span><span>歡迎來信洽談：<a href="mailto:hwteng@nycu.edu.tw">hwteng@nycu.edu.tw</a></span></li>
</ul>
</div></div>
<div class="ff-sec" id="join"><div class="ff-w">
<div class="ff-lab"><div class="ff-n">03</div><h2>想加入我們？一起創造影響力！</h2></div>
<div>
<ul class="fl-join">
<li><span class="ic">🗓️</span><span><b>務必</b>參加每週三下午的實驗室會議。帶著問題來，點心通常有。</span></li>
<li><span class="ic">📘</span><span>建議您修習我的 <i>Machine Learning &amp; FinTech</i> 課程，培養研究所需的能力。</span></li>
<li><span class="ic">🧭</span><span>若您來自其他系所，建議參考<a href="https://imf.nycu.edu.tw/imf/ch/app/artwebsite/view?module=artwebsite&amp;id=5997&amp;serno=b1153a31-aa1c-46a2-8205-b611f9cffa7c">修課規劃</a>，打好財務金融的基礎。</span></li>
<li><span class="ic">✉️</span><span>歡迎來信，並附上成績單、讀書計畫與履歷：<a href="mailto:hwteng@nycu.edu.tw">hwteng@nycu.edu.tw</a></span></li>
</ul>
<p class="ff-more">📚 研究成果：<a href="https://venteng.github.io/Publication.html">論文列表</a></p>
</div>
</div></div>
<div class="ff-foot"><div class="ff-w"><span>鄧惠文 Huei-Wen Teng · 國立陽明交通大學 FIMA Lab</span><span><a href="https://venteng.github.io/index-zh.html">回首頁</a></span></div></div>
</div>

<script src="/lab/fima-lab.js"></script>
