/**
 * 株式会社Aライン 共通ヘッダー・フッター・ナビゲーション部品
 * 1か所修正するだけで全ページ（index.html / flow.html / works.html / faq.html / interview.html / privacy.html）に反映されます。
 */
(function () {
  // 1. 株式会社Aライン 公式ロゴSVG
  const alineLogoSVG = `<svg viewBox="0 0 120 100" class="w-full h-full" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="株式会社Aライン ロゴ">
    <polygon points="44,4 76,4 38,96 6,96" fill="#00968f"/>
    <polygon points="44,4 76,4 114,96 82,96" fill="#00968f"/>
    <polygon points="44,4 76,4 60,42" fill="#075394"/>
  </svg>`;

  // 2. 現在のページ判定（Cloudflare等の .html なしURLにも対応）
  const rawPath = window.location.pathname.split('/').pop() || 'index.html';
  const page = rawPath.replace(/\.html$/, '') || 'index';

  const isTop = page === 'index' || page === '';
  const isFlow = page === 'flow';
  const isWorks = page === 'works';
  const isFaq = page === 'faq';
  const isInterview = page === 'interview' || page === 'interview_2';
  const isPrivacy = page === 'privacy';

  // PCナビのアクティブ状態クラス生成
  function navClass(active) {
    return active
      ? 'text-aline-teal border-b-2 border-aline-teal pb-0.5 transition-colors'
      : 'hover:text-aline-teal transition-colors';
  }

  // スマホナビのアクティブ状態クラス生成
  function mobileClass(active) {
    return active
      ? 'mobile-link flex justify-between items-center px-4 py-3 rounded-xl text-sm font-bold bg-aline-tealLight text-aline-teal'
      : 'mobile-link flex justify-between items-center px-4 py-3 rounded-xl text-sm font-bold text-slate-800 hover:bg-aline-tealLight hover:text-aline-teal';
  }

  const optionsHref = isTop ? '#options' : 'index.html#options';
  const companyHref = isTop ? '#company' : 'index.html#company';
  const contactHref = isTop ? '#contact' : 'index.html#contact';

  // 3. 共通固定ヘッダーHTML（「会社概要」にマウスオーバーで「代表者取材」ドロップダウン表示）
  const headerHTML = `
  <header class="fixed top-0 left-0 right-0 z-50 glass-header border-b border-slate-200/80 shadow-xs">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2">
      <!-- 株式会社Aライン ロゴ＆社名 -->
      <a href="index.html" class="flex items-center gap-2 shrink-0">
        <span class="js-aline-logo w-9 h-8 sm:w-10 sm:h-9 inline-flex items-center justify-center"></span>
        <div class="flex items-baseline gap-2">
          <span class="text-base sm:text-xl font-extrabold tracking-tight text-slate-900">株式会社<span class="font-en">A</span>ライン</span>
        </div>
      </a>

      <!-- PC表示ナビゲーション（6項目横一列＋会社概要ホバーで代表者取材ドロップダウン） -->
      <nav class="hidden md:flex items-center gap-3.5 lg:gap-5 text-xs lg:text-sm font-bold text-slate-700 whitespace-nowrap">
        <a href="index.html" ${isTop ? 'aria-current="page"' : ''} class="${navClass(isTop)}">フロアコーティング</a>
        <a href="${optionsHref}" class="hover:text-aline-teal transition-colors">オプション</a>
        <a href="flow.html" ${isFlow ? 'aria-current="page"' : ''} class="${navClass(isFlow)}">施工の流れ</a>
        <a href="works.html" ${isWorks ? 'aria-current="page"' : ''} class="${navClass(isWorks)}">施工事例</a>
        <a href="faq.html" ${isFaq ? 'aria-current="page"' : ''} class="${navClass(isFaq)}">FAQ (質問)</a>

        <!-- 会社概要（マウスオーバーで「代表者取材」が下に表示） -->
        <div class="relative group py-2">
          <a href="${companyHref}" ${isInterview ? 'aria-current="page"' : ''} class="inline-flex items-center gap-1 ${navClass(isInterview)}">
            <span>会社概要</span>
            <svg class="w-3.5 h-3.5 stroke-current opacity-70 transition-transform duration-200 group-hover:rotate-180" fill="none" stroke-width="2.4" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/>
            </svg>
          </a>
          <!-- ドロップダウンメニュー -->
          <div class="invisible opacity-0 translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all duration-150 absolute right-0 top-full pt-1 w-44 z-50">
            <div class="bg-white rounded-2xl shadow-lg border border-slate-200/90 py-1.5 px-1.5">
              <a href="${companyHref}" class="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold text-slate-700 hover:bg-aline-tealLight hover:text-aline-teal transition-colors">
                <span>会社概要</span>
                <span class="text-[10px] opacity-60">→</span>
              </a>
              <a href="interview.html" ${isInterview ? 'aria-current="page"' : ''} class="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold ${isInterview ? 'bg-aline-tealLight text-aline-teal' : 'text-slate-700 hover:bg-aline-tealLight hover:text-aline-teal'} transition-colors">
                <span>代表者取材</span>
                <span class="text-[10px] opacity-60">→</span>
              </a>
            </div>
          </div>
        </div>
      </nav>

      <!-- PC見積りボタン＆スマホハンバーガーボタン -->
      <div class="flex items-center gap-2 shrink-0">
        <a href="tel:08043588815" class="hidden xl:flex items-center gap-1.5 font-en text-lg font-extrabold text-aline-teal hover:text-aline-tealDark">
          <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.07 21 3 13.93 3 5a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z"/></svg>
          <span>080-4358-8815</span>
        </a>
        <a href="${contactHref}" class="hidden md:inline-flex px-3.5 lg:px-4 py-2.5 rounded-xl bg-aline-teal hover:bg-aline-tealDark text-white text-xs lg:text-sm font-bold shadow-xs transition-all whitespace-nowrap">
          無料お見積り
        </a>
        <!-- スマホ表示ハンバーガーボタン -->
        <button id="menuBtn" type="button" aria-expanded="false" aria-label="メニューを開く" class="md:hidden p-2.5 rounded-xl text-slate-800 hover:bg-slate-100">
          <svg id="iconHamburger" class="w-6 h-6 stroke-current" fill="none" stroke-width="2.3" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/></svg>
          <svg id="iconClose" class="w-6 h-6 stroke-current hidden" fill="none" stroke-width="2.3" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
      </div>
    </div>

    <!-- スマホドロワーメニュー -->
    <div id="mobileMenu" class="md:hidden hidden bg-white border-t border-slate-200 shadow-xl px-4 py-5 space-y-1.5">
      <a href="index.html" class="${mobileClass(isTop)}"><span>フロアコーティング</span><span>→</span></a>
      <a href="${optionsHref}" class="${mobileClass(false)}"><span>オプション</span><span>→</span></a>
      <a href="flow.html" class="${mobileClass(isFlow)}"><span>施工の流れ</span><span>→</span></a>
      <a href="works.html" class="${mobileClass(isWorks)}"><span>施工事例</span><span>→</span></a>
      <a href="faq.html" class="${mobileClass(isFaq)}"><span>FAQ (質問)</span><span>→</span></a>
      <a href="${companyHref}" class="${mobileClass(false)}"><span>会社概要</span><span>→</span></a>
      <a href="interview.html" class="${isInterview ? 'mobile-link flex justify-between items-center pl-7 pr-4 py-2.5 rounded-xl text-sm font-bold bg-aline-tealLight text-aline-teal' : 'mobile-link flex justify-between items-center pl-7 pr-4 py-2.5 rounded-xl text-sm font-bold text-slate-600 hover:bg-aline-tealLight hover:text-aline-teal'}"><span>└ 代表者取材</span><span>→</span></a>
      <div class="pt-3 border-t border-slate-100 grid gap-2">
        <a href="tel:08043588815" class="mobile-link flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-100 text-slate-900 font-en font-extrabold text-sm">080-4358-8815</a>
        <a href="${contactHref}" class="mobile-link flex items-center justify-center py-3.5 rounded-xl bg-aline-teal text-white font-bold text-sm">無料お見積り・ご相談</a>
      </div>
    </div>
  </header>`;

  // 4. 共通フッターHTML（フッターにのみ「個人情報保護」を表示・他より少し控えめなトーンに調整）
  const footerHTML = `
  <footer class="bg-slate-900 text-slate-400 py-10 text-xs">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
      <div class="flex flex-col md:flex-row items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <a href="index.html" class="flex items-center gap-3">
          <span class="js-aline-logo w-8 h-7 bg-white rounded-md p-1 inline-flex items-center justify-center"></span>
          <span class="text-white font-bold text-sm">株式会社<span class="font-en">A</span>ライン</span>
          <span class="hidden sm:inline">| 快適な住まいを実現する</span>
        </a>
        <nav class="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-bold text-slate-300">
          <a href="index.html" class="${isTop ? 'text-white ' : ''}hover:text-aline-teal transition-colors">フロアコーティング</a>
          <a href="${optionsHref}" class="hover:text-aline-teal transition-colors">オプション</a>
          <a href="flow.html" class="${isFlow ? 'text-white ' : ''}hover:text-aline-teal transition-colors">施工の流れ</a>
          <a href="works.html" class="${isWorks ? 'text-white ' : ''}hover:text-aline-teal transition-colors">施工事例</a>
          <a href="faq.html" class="${isFaq ? 'text-white ' : ''}hover:text-aline-teal transition-colors">FAQ (質問)</a>
          <a href="${companyHref}" class="hover:text-aline-teal transition-colors">会社概要</a>
          <a href="interview.html" class="${isInterview ? 'text-white ' : ''}hover:text-aline-teal transition-colors">代表者取材</a>
          <a href="privacy.html" ${isPrivacy ? 'aria-current="page"' : ''} class="${isPrivacy ? 'text-slate-200 ' : 'text-slate-400 '}font-medium hover:text-aline-teal transition-colors">個人情報保護</a>
        </nav>
      </div>
      <div class="flex flex-col sm:flex-row items-center justify-end gap-2 text-slate-500">
        <div>&copy; A-Line Co., Ltd. All Rights Reserved.</div>
      </div>
    </div>
  </footer>`;

  // 5. DOMへの差し込み＆ロゴSVG描画＆スマホメニュー制御
  const headerMount = document.getElementById('common-header');
  if (headerMount) headerMount.innerHTML = headerHTML;

  const footerMount = document.getElementById('common-footer');
  if (footerMount) footerMount.innerHTML = footerHTML;

  document.querySelectorAll('.js-aline-logo').forEach((el) => {
    el.innerHTML = alineLogoSVG;
  });

  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const iconHam = document.getElementById('iconHamburger');
  const iconClose = document.getElementById('iconClose');

  if (menuBtn && mobileMenu) {
    function toggleMenu(open) {
      mobileMenu.classList.toggle('hidden', !open);
      if (iconHam) iconHam.classList.toggle('hidden', open);
      if (iconClose) iconClose.classList.toggle('hidden', !open);
      menuBtn.setAttribute('aria-expanded', String(open));
    }
    menuBtn.addEventListener('click', () => toggleMenu(mobileMenu.classList.contains('hidden')));
    document.querySelectorAll('.mobile-link').forEach((l) => {
      l.addEventListener('click', () => toggleMenu(false));
    });
  }
})();