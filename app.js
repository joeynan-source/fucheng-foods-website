/* 府城食品 FUCHENG｜共用商品資料、跨頁詢價車、商品詳情視窗與表單驗證 */
const FC_PRODUCTS = [
  {
    id: "p1",
    name: "古早味紅蔥肉燥",
    cat: "sauce",
    temp: "常溫保存",
    spec: "便利包 / 1kg 營業用",
    price: 160,
    unit: "組（常溫便利包）",
    heat: "隔水加熱 3 分鐘或直接拌熱飯",
    desc: "嚴選台灣豬肉與手炒紅蔥頭慢火熬煮，拌飯、拌麵、燙青菜一包到位。",
    badge: "人氣經典",
    channel: "家庭零售・餐飲批發"
  },
  {
    id: "p2",
    name: "干貝海鮮 XO 醬",
    cat: "sauce",
    temp: "常溫保存",
    spec: "便利包",
    price: 220,
    unit: "組（常溫便利包）",
    heat: "開袋即拌，炒飯炒青菜 1 分鐘提鮮",
    desc: "鮮香干貝搭配特調海鮮醬底，隔夜白飯也能立刻變身大師級料理。",
    badge: "招牌醬料",
    channel: "家庭零售・拌麵代工"
  },
  {
    id: "p3",
    name: "冰糖雪耳燉",
    cat: "ambient",
    temp: "常溫滅菌",
    spec: "常溫甜品包",
    price: 85,
    unit: "包",
    heat: "開袋即食，冰鎮或溫熱皆宜",
    desc: "高溫商業滅菌鎖住細緻膠質與清甜冰糖香氣，無添加防腐劑、常溫好儲備。",
    badge: "免防腐劑",
    channel: "常溫甜品・通路聯名"
  },
  {
    id: "p4",
    name: "相思紫米粥",
    cat: "ambient",
    temp: "常溫滅菌",
    spec: "常溫甜品包",
    price: 85,
    unit: "包",
    heat: "開袋即食或微波 60 秒",
    desc: "飽滿紅豆與黑糯紫米慢燉，口感綿密微甜不膩，秋冬暖胃與常溫送禮首選。",
    badge: "養生甜品",
    channel: "常溫甜品・電商代工"
  },
  {
    id: "p5",
    name: "港式燉牛腩",
    cat: "ambient",
    temp: "常溫滅菌",
    spec: "300g / 包",
    price: 195,
    unit: "包",
    heat: "隔水加熱 5 分鐘",
    desc: "厚實牛腩搭配秘製柱侯醬汁慢火入味，淋在白飯或撈麵上就是港式茶餐廳主餐。",
    badge: "家庭常備",
    channel: "常溫調理・家庭零售"
  },
  {
    id: "p6",
    name: "法式紅酒牛",
    cat: "ambient",
    temp: "常溫滅菌",
    spec: "300g / 包",
    price: 210,
    unit: "包",
    heat: "隔水加熱 5 分鐘",
    desc: "濃郁紅酒醬汁與軟嫩牛肉慢燉融合，露營、加班宵夜輕鬆上桌。",
    badge: "常溫調理",
    channel: "常溫調理・露營通路"
  },
  {
    id: "p7",
    name: "烤麩燴珍菇（五辛素）",
    cat: "ambient",
    temp: "常溫滅菌",
    spec: "300g / 包",
    price: 145,
    unit: "包",
    heat: "隔水加熱 4 分鐘",
    desc: "飽吸秘製滷汁的烤麩與多種鮮菇，素食友善、常溫保存不佔冷凍庫空間。",
    badge: "五辛素",
    channel: "常溫調理・素食友善"
  },
  {
    id: "p8",
    name: "蜜汁雞丁",
    cat: "ambient",
    temp: "常溫滅菌",
    spec: "300g / 1kg 營業用",
    price: 155,
    unit: "包（300g）",
    heat: "隔水加熱 5 分鐘",
    desc: "鹹甜開胃的蜜汁醬香包裹鮮嫩雞丁，大人小孩都愛，亦提供 1kg 營業規格。",
    badge: "下飯首選",
    channel: "家庭零售・餐飲批發"
  },
  {
    id: "p9",
    name: "辣子雞丁",
    cat: "ambient",
    temp: "常溫滅菌",
    spec: "300g / 1kg 營業用",
    price: 155,
    unit: "包（300g）",
    heat: "隔水加熱 5 分鐘",
    desc: "香辣帶勁不嗆喉，快炒感十足的常溫雞丁調理包，支援 1kg 營業用大量採購。",
    badge: "香辣開胃",
    channel: "家庭零售・餐飲批發"
  },
  {
    id: "p10",
    name: "黑胡椒豬排",
    cat: "chilled",
    temp: "冷凍保存",
    spec: "生鮮調理肉品",
    price: 180,
    unit: "包",
    heat: "解凍後香煎每面 2 分鐘",
    desc: "府城深耕早餐連鎖 23 年經典款，獨門黑胡椒醃漬入味，煎烤快速出餐。",
    badge: "早餐熱銷",
    channel: "早餐連鎖・家庭冷凍"
  },
  {
    id: "p11",
    name: "韓式勁辣雞腿排",
    cat: "chilled",
    temp: "冷凍保存",
    spec: "生鮮調理肉品",
    price: 195,
    unit: "包",
    heat: "氣炸 180°C 12 分鐘或香煎",
    desc: "去骨雞腿排佐韓式甜辣醬均勻醃製，外酥內嫩多汁，餐飲簡餐與家庭皆適用。",
    badge: "冷凍肉品",
    channel: "餐飲批發・家庭冷凍"
  },
  {
    id: "p12",
    name: "義大利肉醬",
    cat: "sauce",
    temp: "冷凍 / 常溫",
    spec: "標準調理包",
    price: 150,
    unit: "包",
    heat: "隔水加熱 4 分鐘拌義大利麵",
    desc: "蕃茄果香與絞肉慢熬，早餐店與簡餐義大利麵高回購率基底醬。",
    badge: "餐飲指定",
    channel: "早餐連鎖・簡餐通路"
  },
  {
    id: "p13",
    name: "麻辣鴨血（營業用）",
    cat: "chilled",
    temp: "常溫 / 冷凍",
    spec: "1kg / 包（營業用）",
    price: 0,
    unit: "需詢價（營業用）",
    heat: "拆袋加熱沸騰即可出餐",
    desc: "香麻入味滑嫩鴨血，專為小火鍋、麵館與電商貼牌設計之 1kg 營業大包裝。",
    badge: "營業大包",
    channel: "B2B 批發・客製代工"
  },
  {
    id: "p14",
    name: "多口味舒肥雞胸肉",
    cat: "chilled",
    temp: "冷藏保存",
    spec: "客製代工 / 批發",
    price: 0,
    unit: "需詢價（代工／批發）",
    heat: "拆袋即食或微溫享用",
    desc: "精準低溫舒肥鎖住肉汁，支援健身餐飲品牌與超商通路客製化口味開發。",
    badge: "冷藏新線",
    channel: "B2B 客製代工"
  }
];

const CART_KEY = "fucheng_cart_v1";

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY) || "{}");
  } catch {
    return {};
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function getTempStyle(temp) {
  if (temp.includes("常溫")) return "bg-[#E9F3EE] text-[#1E5641]";
  if (temp.includes("冷藏")) return "bg-[#FDF1E6] text-[#9A4B16]";
  return "bg-[#EEF2F6] text-[#334E68]";
}

function renderSharedShell(activePage) {
  const navItems = [
    { key: "home", href: "index.html", label: "首頁" },
    { key: "about", href: "about.html", label: "關於與食安" },
    { key: "oem", href: "oem.html", label: "客製化代工" },
    { key: "products", href: "products.html", label: "產品訂購" },
    { key: "news", href: "news.html", label: "最新消息" },
    { key: "contact", href: "contact.html", label: "訂購與聯絡" }
  ];

  const headerHost = document.getElementById("siteHeader");
  if (headerHost) {
    headerHost.innerHTML = `
      <div class="bg-[#1E1916] text-[#F2ECE1] text-xs py-2 px-4">
        <div class="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span class="inline-flex items-center gap-1.5 font-medium text-[#E9F3EE]">
            <svg class="w-3.5 h-3.5 text-[#6EE7B7]" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"/></svg>
            通過 FSSC 22000・ISO 22000・HACCP 三重國際食安驗證
          </span>
          <div class="flex items-center gap-4 text-[#D6CEC2]">
            <span>零售滿 $2,500 享 95 折</span>
            <span class="hidden sm:inline">｜</span>
            <a href="tel:0226890575" class="hidden sm:inline hover:text-white transition tabular">(02) 2689-0575</a>
          </div>
        </div>
      </div>
      <header class="sticky top-0 z-30 bg-[#FAF7F2]/95 backdrop-blur-sm border-b border-[#E2D9CB]">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a href="index.html" class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-lg bg-[#A63A24] text-[#FAF7F2] flex items-center justify-center font-serif-tc font-bold text-lg">府</div>
            <div class="leading-tight">
              <div class="font-serif-tc font-bold text-lg tracking-wide text-[#1E1916]">府城食品</div>
              <div class="text-[11px] tracking-[0.14em] text-[#5C534A] uppercase">Fu-Cheng Foods · Est. 2003</div>
            </div>
          </a>
          <nav class="hidden lg:flex items-center gap-6 text-sm font-medium text-[#5C534A]">
            ${navItems.map(n => `<a href="${n.href}" class="hover:text-[#A63A24] transition ${activePage === n.key ? "nav-active" : ""}">${n.label}</a>`).join("")}
          </nav>
          <div class="flex items-center gap-2">
            <button type="button" onclick="fcOpenDrawer()" class="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#D4C7B4] bg-white text-sm font-medium text-[#1E1916] hover:border-[#A63A24] hover:text-[#A63A24] transition cursor-pointer">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007Z"/></svg>
              <span class="hidden sm:inline">清單</span>
              <span id="fcCartBadge" class="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#A63A24] text-white text-xs font-semibold tabular">0</span>
            </button>
            <a href="oem.html#oem-form" class="hidden sm:inline-flex items-center px-4 py-2 rounded-lg bg-[#A63A24] text-white text-sm font-medium hover:bg-[#852C1A] transition">洽詢代工</a>
            <button type="button" onclick="document.getElementById('mobileNav').classList.toggle('hidden')" class="lg:hidden p-2 rounded-lg border border-[#D4C7B4] bg-white text-[#1E1916] cursor-pointer" aria-label="展開選單">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"/></svg>
            </button>
          </div>
        </div>
        <div id="mobileNav" class="hidden lg:hidden border-t border-[#E2D9CB] bg-[#FAF7F2] px-4 py-3 space-y-1">
          ${navItems.map(n => `<a href="${n.href}" class="block px-3 py-2 rounded-lg text-sm ${activePage === n.key ? "bg-[#F2ECE1] text-[#A63A24] font-semibold" : "text-[#5C534A]"}">${n.label}</a>`).join("")}
        </div>
      </header>
    `;
  }

  const footerHost = document.getElementById("siteFooter");
  if (footerHost) {
    footerHost.innerHTML = `
      <footer class="bg-[#1E1916] text-[#C8BFB2] text-xs py-12 px-4 sm:px-6 mt-auto">
        <div class="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-white/10">
          <div class="md:col-span-5 space-y-2">
            <div class="font-serif-tc text-lg font-bold text-[#FAF7F2]">府城食品｜府城事業有限公司</div>
            <p class="text-[#9E9487] leading-relaxed">創立於 2003 年，傳承台南府城古早味，專注商業滅菌常溫食品、醬料充填與生鮮肉品客製化代工。</p>
          </div>
          <div class="md:col-span-4 space-y-1.5">
            <div class="text-[#FAF7F2] font-semibold mb-2">食安與聯絡資訊</div>
            <div>電話：(02) 2689-0575 ｜ 傳真：(02) 2689-0576</div>
            <div>信箱：fucheng0226890575@gmail.com</div>
            <div>地址：新北市樹林區三俊街 65 巷 27-1 號 10 樓</div>
            <div>工廠登記：99-725771-00 ｜ 登錄字號：F-180042214-00000-4</div>
          </div>
          <div class="md:col-span-3 space-y-1.5">
            <div class="text-[#FAF7F2] font-semibold mb-2">網站導覽</div>
            <div class="grid grid-cols-2 gap-1.5">
              ${navItems.map(n => `<a href="${n.href}" class="hover:text-white transition">${n.label}</a>`).join("")}
            </div>
          </div>
        </div>
        <div class="max-w-6xl mx-auto pt-6 flex flex-col sm:flex-row justify-between gap-2 text-[#9E9487]">
          <span>統一編號：80042214</span>
          <span>© 2003–2026 Fu-Cheng Enterprise Co., Ltd. All rights reserved.</span>
        </div>
      </footer>

      <div id="fcDrawerBackdrop" class="drawer-backdrop fixed inset-0 z-40 bg-black/40 opacity-0 pointer-events-none" onclick="fcCloseDrawer()"></div>
      <aside id="fcDrawerPanel" class="drawer-panel fixed top-0 right-0 z-50 h-full w-full max-w-md bg-[#FAF7F2] border-l border-[#E2D9CB] translate-x-full flex flex-col">
        <div class="px-6 py-5 border-b border-[#E2D9CB] flex items-center justify-between bg-white">
          <div>
            <h3 class="font-serif-tc text-lg font-bold">訂購與詢價清單</h3>
            <p class="text-xs text-[#5C534A]">跨頁自動保留，滿 $2,500 享 95 折試算</p>
          </div>
          <button type="button" onclick="fcCloseDrawer()" class="p-2 rounded-lg text-[#5C534A] hover:bg-[#F2ECE1] cursor-pointer" aria-label="關閉清單">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12"/></svg>
          </button>
        </div>
        <div id="fcDrawerList" class="flex-1 overflow-y-auto p-6 space-y-3"></div>
        <div id="fcDrawerSummary" class="p-6 border-t border-[#E2D9CB] bg-white space-y-3"></div>
      </aside>

      <div id="fcModal" class="hidden fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onclick="if(event.target===this)fcCloseModal()">
        <div id="fcModalBody" class="bg-white rounded-2xl border border-[#E2D9CB] max-w-lg w-full p-6 sm:p-8 space-y-5"></div>
      </div>
    `;
  }
  fcSyncCartUI();
}

function fcAddCart(id) {
  const c = loadCart();
  c[id] = (c[id] || 0) + 1;
  saveCart(c);
  fcSyncCartUI();
  if (typeof window.onCartChange === "function") window.onCartChange();
}

function fcDecCart(id) {
  const c = loadCart();
  if (!c[id]) return;
  c[id] -= 1;
  if (c[id] <= 0) delete c[id];
  saveCart(c);
  fcSyncCartUI();
  if (typeof window.onCartChange === "function") window.onCartChange();
}

function fcOpenDrawer() {
  document.getElementById("fcDrawerBackdrop")?.classList.remove("opacity-0", "pointer-events-none");
  document.getElementById("fcDrawerPanel")?.classList.remove("translate-x-full");
}

function fcCloseDrawer() {
  document.getElementById("fcDrawerBackdrop")?.classList.add("opacity-0", "pointer-events-none");
  document.getElementById("fcDrawerPanel")?.classList.add("translate-x-full");
}

function fcOpenProductModal(id) {
  const p = FC_PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const body = document.getElementById("fcModalBody");
  body.innerHTML = `
    <div class="flex items-start justify-between gap-4">
      <div class="space-y-1">
        <span class="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium ${getTempStyle(p.temp)}">${p.temp}</span>
        <h3 class="font-serif-tc text-2xl font-bold text-[#1E1916]">${p.name}</h3>
      </div>
      <button type="button" onclick="fcCloseModal()" class="p-1.5 rounded-lg text-[#5C534A] hover:bg-[#F2ECE1] cursor-pointer">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12"/></svg>
      </button>
    </div>
    <p class="text-sm text-[#5C534A] leading-relaxed">${p.desc}</p>
    <dl class="bg-[#FAF7F2] rounded-xl p-4 space-y-2 text-xs">
      <div class="flex justify-between gap-4"><dt class="text-[#5C534A]">包裝規格</dt><dd class="font-medium text-[#1E1916]">${p.spec}</dd></div>
      <div class="flex justify-between gap-4"><dt class="text-[#5C534A]">參考售價</dt><dd class="font-semibold text-[#A63A24] tabular">${p.price > 0 ? `$${p.price} / ${p.unit}` : p.unit}</dd></div>
      <div class="flex justify-between gap-4"><dt class="text-[#5C534A]">建議加熱</dt><dd class="font-medium text-[#1E1916]">${p.heat}</dd></div>
      <div class="flex justify-between gap-4"><dt class="text-[#5C534A]">適用對象</dt><dd class="font-medium text-[#1E1916]">${p.channel}</dd></div>
    </dl>
    <div class="flex justify-end gap-2.5">
      <button type="button" onclick="fcCloseModal()" class="px-4 py-2.5 rounded-lg border border-[#D4C7B4] text-sm font-medium text-[#5C534A] cursor-pointer">關閉</button>
      <button type="button" onclick="fcAddCart('${p.id}');fcCloseModal();fcOpenDrawer();" class="px-5 py-2.5 rounded-lg bg-[#A63A24] text-white text-sm font-medium hover:bg-[#852C1A] cursor-pointer">加入清單</button>
    </div>
  `;
  document.getElementById("fcModal").classList.remove("hidden");
}

function fcCloseModal() {
  document.getElementById("fcModal")?.classList.add("hidden");
}

function fcSyncCartUI() {
  const c = loadCart();
  const entries = Object.entries(c).filter(([, q]) => q > 0);
  const count = entries.reduce((acc, [, q]) => acc + q, 0);
  const badge = document.getElementById("fcCartBadge");
  if (badge) badge.textContent = count;

  const listEl = document.getElementById("fcDrawerList");
  const sumEl = document.getElementById("fcDrawerSummary");
  if (!listEl || !sumEl) return;

  if (entries.length === 0) {
    listEl.innerHTML = `<div class="text-center py-12 space-y-2"><div class="text-sm font-medium">清單目前是空的</div><p class="text-xs text-[#5C534A]">至「產品訂購」挑選品項，可自動試算滿 $2,500 享 95 折。</p></div>`;
    sumEl.innerHTML = `<a href="products.html" class="block w-full text-center py-3 rounded-lg bg-[#1E1916] text-white text-sm font-medium">前往挑選商品</a>`;
    return;
  }

  let subtotal = 0;
  let hasQuoteOnly = false;
  listEl.innerHTML = entries.map(([id, qty]) => {
    const p = FC_PRODUCTS.find(x => x.id === id);
    if (!p) return "";
    if (p.price > 0) subtotal += p.price * qty;
    else hasQuoteOnly = true;
    return `
      <div class="bg-white rounded-xl border border-[#E2D9CB] p-4 flex items-center justify-between gap-3">
        <div class="min-w-0">
          <div class="font-medium text-sm text-[#1E1916] truncate">${p.name}</div>
          <div class="text-xs text-[#5C534A] mt-0.5">${p.price > 0 ? `$${p.price} × ${qty}` : "營業／代工另行報價"}</div>
        </div>
        <div class="inline-flex items-center gap-2 shrink-0">
          <button type="button" onclick="fcDecCart('${id}')" class="w-7 h-7 rounded border border-[#D4C7B4] text-sm hover:bg-[#F2ECE1] cursor-pointer">−</button>
          <span class="text-sm font-semibold tabular min-w-[20px] text-center">${qty}</span>
          <button type="button" onclick="fcAddCart('${id}')" class="w-7 h-7 rounded border border-[#D4C7B4] text-sm hover:bg-[#F2ECE1] cursor-pointer">+</button>
        </div>
      </div>
    `;
  }).join("");

  const qualified = subtotal >= 2500;
  const finalTotal = qualified ? Math.round(subtotal * 0.95) : subtotal;
  const gap = Math.max(0, 2500 - subtotal);

  sumEl.innerHTML = `
    <div class="space-y-1.5 text-xs">
      <div class="flex justify-between"><span class="text-[#5C534A]">計價商品小計</span><span class="tabular font-medium">$${subtotal.toLocaleString()}</span></div>
      ${qualified
        ? `<div class="flex justify-between text-[#1E5641] font-medium"><span>滿 $2,500 享 95 折優惠</span><span class="tabular">-$${(subtotal - finalTotal).toLocaleString()}</span></div>`
        : `<div class="text-[#852C1A]">再差 <strong class="tabular">$${gap.toLocaleString()}</strong> 即享全館 95 折優惠</div>`
      }
      ${hasQuoteOnly ? `<div class="text-[#5C534A]">※ 含營業／代工詢價品項，將由專人另行報價</div>` : ""}
      <div class="flex justify-between text-sm font-bold text-[#1E1916] pt-2 border-t border-[#EFE8DC]">
        <span>試算總計</span><span class="tabular text-[#A63A24]">$${finalTotal.toLocaleString()}</span>
      </div>
    </div>
    <a href="contact.html?from=cart" class="block w-full text-center py-3 rounded-lg bg-[#A63A24] text-white text-sm font-medium hover:bg-[#852C1A] transition">帶入表單送出訂購／詢價</a>
  `;
}

function fcCartToText() {
  const c = loadCart();
  const lines = Object.entries(c)
    .filter(([, q]) => q > 0)
    .map(([id, q]) => {
      const p = FC_PRODUCTS.find(x => x.id === id);
      return p ? `• ${p.name}（${p.spec}）× ${q}` : "";
    })
    .filter(Boolean);
  return lines.length ? "【清單訂購／詢價品項】\n" + lines.join("\n") + "\n\n請協助確認報價與出貨日，謝謝！" : "";
}
