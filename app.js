const API_BASE = "https://api.frankfurter.dev/v2";
const REFRESH_INTERVAL = 30 * 60 * 1000;
const CACHE_KEY = "rate-now:last-rate";
const currencyChineseNames = {
  AED: "阿联酋迪拉姆", AFN: "阿富汗尼", ALL: "阿尔巴尼亚列克", AMD: "亚美尼亚德拉姆", ANG: "荷属安的列斯盾",
  AOA: "安哥拉宽扎", ARS: "阿根廷比索", AUD: "澳大利亚元", AWG: "阿鲁巴弗罗林", AZN: "阿塞拜疆马纳特",
  BAM: "波黑可兑换马克", BBD: "巴巴多斯元", BDT: "孟加拉塔卡", BGN: "保加利亚列弗", BHD: "巴林第纳尔",
  BIF: "布隆迪法郎", BMD: "百慕大元", BND: "文莱元", BOB: "玻利维亚诺", BRL: "巴西雷亚尔",
  BSD: "巴哈马元", BTN: "不丹努尔特鲁姆", BWP: "博茨瓦纳普拉", BYN: "白俄罗斯卢布", BZD: "伯利兹元",
  CAD: "加拿大元", CDF: "刚果法郎", CHF: "瑞士法郎", CLP: "智利比索", CNY: "人民币",
  COP: "哥伦比亚比索", CRC: "哥斯达黎加科朗", CUP: "古巴比索", CVE: "佛得角埃斯库多", CZK: "捷克克朗",
  DJF: "吉布提法郎", DKK: "丹麦克朗", DOP: "多米尼加比索", DZD: "阿尔及利亚第纳尔", EGP: "埃及镑",
  ERN: "厄立特里亚纳克法", ETB: "埃塞俄比亚比尔", EUR: "欧元", FJD: "斐济元", FKP: "福克兰群岛镑",
  GBP: "英镑", GEL: "格鲁吉亚拉里", GHS: "加纳塞地", GIP: "直布罗陀镑", GMD: "冈比亚达拉西",
  GNF: "几内亚法郎", GTQ: "危地马拉格查尔", GYD: "圭亚那元", HKD: "港币", HNL: "洪都拉斯伦皮拉",
  HTG: "海地古德", HUF: "匈牙利福林", IDR: "印尼盾", ILS: "以色列新谢克尔", INR: "印度卢比",
  IQD: "伊拉克第纳尔", IRR: "伊朗里亚尔", ISK: "冰岛克朗", JMD: "牙买加元", JOD: "约旦第纳尔",
  JPY: "日元", KES: "肯尼亚先令", KGS: "吉尔吉斯斯坦索姆", KHR: "柬埔寨瑞尔", KMF: "科摩罗法郎",
  KPW: "朝鲜圆", KRW: "韩元", KWD: "科威特第纳尔", KYD: "开曼群岛元", KZT: "哈萨克斯坦坚戈",
  LAK: "老挝基普", LBP: "黎巴嫩镑", LKR: "斯里兰卡卢比", LRD: "利比里亚元", LSL: "莱索托洛蒂",
  LYD: "利比亚第纳尔", MAD: "摩洛哥迪拉姆", MDL: "摩尔多瓦列伊", MGA: "马达加斯加阿里亚里", MKD: "北马其顿第纳尔",
  MMK: "缅甸元", MNT: "蒙古图格里克", MOP: "澳门元", MRU: "毛里塔尼亚乌吉亚", MUR: "毛里求斯卢比",
  MVR: "马尔代夫拉菲亚", MWK: "马拉维克瓦查", MXN: "墨西哥比索", MYR: "马来西亚林吉特", MZN: "莫桑比克梅蒂卡尔",
  NAD: "纳米比亚元", NGN: "尼日利亚奈拉", NIO: "尼加拉瓜科多巴", NOK: "挪威克朗", NPR: "尼泊尔卢比",
  NZD: "新西兰元", OMR: "阿曼里亚尔", PAB: "巴拿马巴波亚", PEN: "秘鲁索尔", PGK: "巴布亚新几内亚基那",
  PHP: "菲律宾比索", PKR: "巴基斯坦卢比", PLN: "波兰兹罗提", PYG: "巴拉圭瓜拉尼", QAR: "卡塔尔里亚尔",
  RON: "罗马尼亚列伊", RSD: "塞尔维亚第纳尔", RUB: "俄罗斯卢布", RWF: "卢旺达法郎", SAR: "沙特里亚尔",
  SBD: "所罗门群岛元", SCR: "塞舌尔卢比", SDG: "苏丹镑", SEK: "瑞典克朗", SGD: "新加坡元",
  SHP: "圣赫勒拿镑", SLE: "塞拉利昂利昂", SOS: "索马里先令", SRD: "苏里南元", SSP: "南苏丹镑",
  STN: "圣多美和普林西比多布拉", SYP: "叙利亚镑", SZL: "斯威士兰里兰吉尼", THB: "泰铢", TJS: "塔吉克斯坦索莫尼",
  TMT: "土库曼斯坦马纳特", TND: "突尼斯第纳尔", TOP: "汤加潘加", TRY: "土耳其里拉", TTD: "特立尼达和多巴哥元",
  TWD: "新台币", TZS: "坦桑尼亚先令", UAH: "乌克兰格里夫纳", UGX: "乌干达先令", USD: "美元",
  UYU: "乌拉圭比索", UZS: "乌兹别克斯坦苏姆", VES: "委内瑞拉玻利瓦尔", VND: "越南盾", VUV: "瓦努阿图瓦图",
  WST: "萨摩亚塔拉", XAF: "中非法郎", XCD: "东加勒比元", XOF: "西非法郎", XPF: "太平洋法郎",
  YER: "也门里亚尔", ZAR: "南非兰特", ZMW: "赞比亚克瓦查", ZWG: "津巴布韦金", ZWL: "津巴布韦元"
};

const hiddenCurrencyCodes = new Set(["XAG", "XAU", "XPD", "XPT"]);

const searchAliases = {
  CNY: "人民币 中国 大陆 china chinese yuan rmb",
  USD: "美元 美国 美利坚 united states america dollar us",
  EUR: "欧元 欧洲 欧盟 euro europe european union",
  GBP: "英镑 英国 不列颠 united kingdom britain pound sterling",
  JPY: "日元 日本 japan yen",
  HKD: "港币 香港 hong kong dollar",
  TWD: "新台币 台币 台湾 taiwan dollar",
  KRW: "韩元 韩国 南韩 korea won",
  SGD: "新加坡元 新币 新加坡 singapore dollar",
  AUD: "澳元 澳大利亚 澳洲 australia dollar",
  CAD: "加元 加拿大 canada dollar",
  CHF: "瑞士法郎 瑞士 switzerland swiss franc",
  NZD: "新西兰元 纽币 新西兰 new zealand dollar",
  THB: "泰铢 泰国 thailand baht",
  MYR: "马来西亚林吉特 马币 马来西亚 malaysia ringgit",
  AED: "阿联酋迪拉姆 迪拜 阿布扎比 uae dirham dubai",
  TRY: "土耳其里拉 土耳其 turkey lira"
};

const countryCurrencyAliases = {
  CNY: "中国 大陆 mainland china",
  USD: "美国 美利坚 usa us united states america 美属萨摩亚 关岛 波多黎各",
  EUR: "荷兰 德国 法国 意大利 西班牙 葡萄牙 爱尔兰 奥地利 比利时 芬兰 希腊 卢森堡 斯洛伐克 斯洛文尼亚 爱沙尼亚 拉脱维亚 立陶宛 克罗地亚 马耳他 塞浦路斯 欧元区 netherlands holland germany france italy spain portugal ireland austria belgium finland greece luxembourg slovakia slovenia estonia latvia lithuania croatia malta cyprus eurozone",
  GBP: "英国 英格兰 苏格兰 威尔士 北爱尔兰 united kingdom uk britain england scotland wales northern ireland",
  JPY: "日本 japan",
  HKD: "香港 hong kong",
  TWD: "台湾 taiwan",
  KRW: "韩国 南韩 korea south korea",
  SGD: "新加坡 singapore",
  AUD: "澳大利亚 澳洲 australia",
  CAD: "加拿大 canada",
  CHF: "瑞士 列支敦士登 switzerland liechtenstein",
  NZD: "新西兰 new zealand",
  THB: "泰国 thailand",
  MYR: "马来西亚 malaysia",
  AED: "阿联酋 迪拜 阿布扎比 united arab emirates uae dubai abu dhabi",
  TRY: "土耳其 turkey",
  INR: "印度 india",
  IDR: "印尼 印度尼西亚 indonesia",
  PHP: "菲律宾 philippines",
  VND: "越南 vietnam",
  BRL: "巴西 brazil",
  MXN: "墨西哥 mexico",
  ZAR: "南非 south africa",
  SAR: "沙特 沙特阿拉伯 saudi arabia",
  NOK: "挪威 norway",
  SEK: "瑞典 sweden",
  DKK: "丹麦 denmark",
  PLN: "波兰 poland",
  CZK: "捷克 czech czechia",
  HUF: "匈牙利 hungary",
  RON: "罗马尼亚 romania",
  RUB: "俄罗斯 russia",
  ILS: "以色列 israel",
  EGP: "埃及 egypt"
};

const zhRegionNames = typeof Intl.DisplayNames === "function" ? new Intl.DisplayNames(["zh-CN"], { type: "region" }) : null;
const enRegionNames = typeof Intl.DisplayNames === "function" ? new Intl.DisplayNames(["en"], { type: "region" }) : null;

const fallbackCurrencies = [
  ["CNY", "人民币"], ["USD", "美元"], ["EUR", "欧元"], ["GBP", "英镑"],
  ["JPY", "日元"], ["HKD", "港币"], ["TWD", "新台币"], ["KRW", "韩元"],
  ["SGD", "新加坡元"], ["AUD", "澳大利亚元"], ["CAD", "加拿大元"],
  ["CHF", "瑞士法郎"], ["NZD", "新西兰元"], ["TRY", "土耳其里拉"],
  ["THB", "泰铢"], ["MYR", "马来西亚林吉特"], ["AED", "阿联酋迪拉姆"]
];

const currencyCountries = {
  AED: "AE", AFN: "AF", ALL: "AL", AMD: "AM", ANG: "CW", AOA: "AO", ARS: "AR", AUD: "AU", AWG: "AW", AZN: "AZ",
  BAM: "BA", BBD: "BB", BDT: "BD", BGN: "BG", BHD: "BH", BIF: "BI", BMD: "BM", BND: "BN", BOB: "BO", BRL: "BR",
  BSD: "BS", BTN: "BT", BWP: "BW", BYN: "BY", BZD: "BZ", CAD: "CA", CDF: "CD", CHF: "CH", CLP: "CL", CNY: "CN",
  COP: "CO", CRC: "CR", CUP: "CU", CVE: "CV", CZK: "CZ", DJF: "DJ", DKK: "DK", DOP: "DO", DZD: "DZ", EGP: "EG",
  ERN: "ER", ETB: "ET", EUR: "EU", FJD: "FJ", FKP: "FK", GBP: "GB", GEL: "GE", GHS: "GH", GIP: "GI", GMD: "GM",
  GNF: "GN", GTQ: "GT", GYD: "GY", HKD: "HK", HNL: "HN", HTG: "HT", HUF: "HU", IDR: "ID", ILS: "IL", INR: "IN",
  IQD: "IQ", IRR: "IR", ISK: "IS", JMD: "JM", JOD: "JO", JPY: "JP", KES: "KE", KGS: "KG", KHR: "KH", KMF: "KM",
  KPW: "KP", KRW: "KR", KWD: "KW", KYD: "KY", KZT: "KZ", LAK: "LA", LBP: "LB", LKR: "LK", LRD: "LR", LSL: "LS",
  LYD: "LY", MAD: "MA", MDL: "MD", MGA: "MG", MKD: "MK", MMK: "MM", MNT: "MN", MOP: "MO", MRU: "MR", MUR: "MU",
  MVR: "MV", MWK: "MW", MXN: "MX", MYR: "MY", MZN: "MZ", NAD: "NA", NGN: "NG", NIO: "NI", NOK: "NO", NPR: "NP",
  NZD: "NZ", OMR: "OM", PAB: "PA", PEN: "PE", PGK: "PG", PHP: "PH", PKR: "PK", PLN: "PL", PYG: "PY", QAR: "QA",
  RON: "RO", RSD: "RS", RUB: "RU", RWF: "RW", SAR: "SA", SBD: "SB", SCR: "SC", SDG: "SD", SEK: "SE", SGD: "SG",
  SHP: "SH", SLE: "SL", SOS: "SO", SRD: "SR", SSP: "SS", STN: "ST", SYP: "SY", SZL: "SZ", THB: "TH", TJS: "TJ",
  TMT: "TM", TND: "TN", TOP: "TO", TRY: "TR", TTD: "TT", TWD: "TW", TZS: "TZ", UAH: "UA", UGX: "UG", USD: "US",
  UYU: "UY", UZS: "UZ", VES: "VE", VND: "VN", VUV: "VU", WST: "WS", XAF: "CM", XCD: "AG", XOF: "SN", XPF: "PF",
  YER: "YE", ZAR: "ZA", ZMW: "ZM", ZWG: "ZW", ZWL: "ZW"
};

function flagFor(currency) {
  const country = currencyCountries[currency];
  if (country === "EU") return "🇪🇺";
  if (!country) return currency?.startsWith("X") ? "🌐" : "🏳️";
  return [...country].map(letter => String.fromCodePoint(127397 + letter.charCodeAt())).join("");
}

function flagMarkup(currency) {
  const country = currencyCountries[currency];
  if (!country || country === "EU") return `<span class="flag-fallback">${flagFor(currency)}</span>`;
  return `<img src="https://flagcdn.com/w40/${country.toLowerCase()}.png" srcset="https://flagcdn.com/w80/${country.toLowerCase()}.png 2x" alt="" loading="lazy" />`;
}

const el = Object.fromEntries(["amount", "fromCurrency", "toCurrency", "fromFlag", "toFlag", "fromCurrencyText", "toCurrencyText", "fromCurrencyTrigger", "toCurrencyTrigger", "fromCurrencyMenu", "toCurrencyMenu", "fromCurrencySearch", "toCurrencySearch", "fromCurrencyList", "toCurrencyList", "result", "rateLine", "cardRate", "heroAmount", "heroFrom", "heroTo", "updateTime", "refreshButton", "swapButton", "liveBadge", "liveText"].map(id => [id, document.getElementById(id)]));
let currentRate = null;
let requestController = null;
let currencyList = fallbackCurrencies;

const pickers = {
  fromCurrency: {
    select: el.fromCurrency,
    trigger: el.fromCurrencyTrigger,
    menu: el.fromCurrencyMenu,
    search: el.fromCurrencySearch,
    list: el.fromCurrencyList,
    text: el.fromCurrencyText,
    flag: el.fromFlag
  },
  toCurrency: {
    select: el.toCurrency,
    trigger: el.toCurrencyTrigger,
    menu: el.toCurrencyMenu,
    search: el.toCurrencySearch,
    list: el.toCurrencyList,
    text: el.toCurrencyText,
    flag: el.toFlag
  }
};

function populateCurrencies(list = fallbackCurrencies) {
  currencyList = list
    .filter(([code]) => currencyChineseNames[code] && currencyCountries[code] && !hiddenCurrencyCodes.has(code))
    .map(([code]) => [code, currencyChineseNames[code]])
    .sort((a, b) => {
    const priority = ["CNY", "USD", "EUR", "GBP", "JPY", "HKD", "TWD"];
    const ai = priority.indexOf(a[0]); const bi = priority.indexOf(b[0]);
    if (ai !== -1 || bi !== -1) return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
    return a[0].localeCompare(b[0]);
  });
  const availableCodes = new Set(currencyList.map(([code]) => code));
  for (const select of [el.fromCurrency, el.toCurrency]) {
    const selected = select.value;
    select.innerHTML = currencyList.map(([code, name]) => `<option value="${code}">${code} · ${name}</option>`).join("");
    select.value = availableCodes.has(selected) ? selected : (select === el.fromCurrency ? "USD" : "CNY");
  }
  renderCurrencyList("fromCurrency");
  renderCurrencyList("toCurrency");
  updateFlags();
}

function parseAmount(value) {
  return Number(String(value).replace(/,/g, "").replace(/[^\d.-]/g, ""));
}

function formatAmount(value, currency) {
  if (!Number.isFinite(value)) return "—";
  const fraction = Math.abs(value) >= 100 ? 2 : 4;
  return new Intl.NumberFormat("zh-CN", { maximumFractionDigits: fraction }).format(value);
}

function updateFlags() {
  el.fromFlag.innerHTML = flagMarkup(el.fromCurrency.value);
  el.toFlag.innerHTML = flagMarkup(el.toCurrency.value);
  el.fromCurrencyText.textContent = selectedCurrencyText(el.fromCurrency);
  el.toCurrencyText.textContent = selectedCurrencyText(el.toCurrency);
  updateHero();
}

function selectedCurrencyText(select) {
  const option = select.selectedOptions[0];
  return option ? option.textContent : select.value;
}

function searchTextFor(code, name) {
  const country = currencyCountries[code];
  const localizedCountryNames = country && country !== "EU"
    ? `${zhRegionNames?.of(country) || ""} ${enRegionNames?.of(country) || ""}`
    : "";
  return `${code} ${name} ${localizedCountryNames} ${searchAliases[code] || ""} ${countryCurrencyAliases[code] || ""}`.toLowerCase();
}

function renderCurrencyList(key, query = "") {
  const picker = pickers[key];
  const q = query.trim().toLowerCase();
  const matches = currencyList.filter(([code, name]) => !q || searchTextFor(code, name).includes(q));
  picker.list.innerHTML = matches.length
    ? matches.map(([code, name]) => `
        <button class="currency-option${code === picker.select.value ? " selected" : ""}" type="button" role="option" aria-selected="${code === picker.select.value}" data-code="${code}">
          <span class="flag" aria-hidden="true">${flagMarkup(code)}</span>
          <span><strong>${code}</strong><small>${name}</small></span>
        </button>
      `).join("")
    : `<p class="currency-empty">没找到，试试输入货币代码，比如 USD、CNY。</p>`;
}

function openCurrencyMenu(key) {
  closeCurrencyMenus(key);
  const picker = pickers[key];
  picker.menu.hidden = false;
  picker.trigger.setAttribute("aria-expanded", "true");
  picker.search.value = "";
  renderCurrencyList(key);
  requestAnimationFrame(() => picker.search.focus());
}

function closeCurrencyMenus(exceptKey = "") {
  Object.entries(pickers).forEach(([key, picker]) => {
    if (key === exceptKey) return;
    picker.menu.hidden = true;
    picker.trigger.setAttribute("aria-expanded", "false");
  });
}

function chooseCurrency(key, code) {
  const picker = pickers[key];
  if (picker.select.value === code) {
    closeCurrencyMenus();
    return;
  }
  picker.select.value = code;
  picker.select.dispatchEvent(new Event("change", { bubbles: true }));
  closeCurrencyMenus();
}

function currencyLabel(select) {
  return currencyChineseNames[select.value] || select.value;
}

function updateHero() {
  const amount = parseAmount(el.amount.value);
  el.heroAmount.textContent = Number.isFinite(amount) ? formatAmount(amount) : "—";
  el.heroFrom.textContent = currencyLabel(el.fromCurrency);
  el.heroTo.textContent = currencyLabel(el.toCurrency);
}

function calculate() {
  const amount = parseAmount(el.amount.value);
  if (!Number.isFinite(amount) || amount < 0) {
    el.result.textContent = "请输入金额";
    updateHero();
    return;
  }
  updateHero();
  if (el.fromCurrency.value === el.toCurrency.value) currentRate = 1;
  if (currentRate == null) return;
  el.result.textContent = formatAmount(amount * currentRate, el.toCurrency.value);
  el.rateLine.textContent = `1 ${el.fromCurrency.value} = ${formatAmount(currentRate, el.toCurrency.value)} ${el.toCurrency.value}`;
  el.cardRate.textContent = `1 ${el.fromCurrency.value} = ${formatAmount(currentRate, el.toCurrency.value)} ${el.toCurrency.value}`;
}

function setStatus(type, text) {
  el.liveBadge.className = `live-badge ${type}`;
  el.liveText.textContent = text;
}

async function loadCurrencies() {
  try {
    const response = await fetch(`${API_BASE}/currencies`);
    if (!response.ok) return;
    const data = await response.json();
    const list = data.map(item => [item.iso_code || item.code, item.name]).filter(([code, name]) => code && name);
    if (list.length) populateCurrencies(list);
  } catch (_) {
    // 常用货币列表足以让换算器继续工作。
  }
}

async function fetchRate({ manual = false } = {}) {
  requestController?.abort();
  requestController = new AbortController();
  const from = el.fromCurrency.value;
  const to = el.toCurrency.value;
  el.refreshButton.classList.add("loading");
  setStatus("", "正在更新");

  if (from === to) {
    currentRate = 1;
    const now = new Date();
    renderTimestamp(now, "同币种");
    calculate();
    el.refreshButton.classList.remove("loading");
    setStatus("online", "换算就绪");
    return;
  }

  try {
    const response = await fetch(`${API_BASE}/rate/${from}/${to}`, { signal: requestController.signal, cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    if (!Number.isFinite(data.rate)) throw new Error("无效汇率数据");
    currentRate = data.rate;
    const cached = { from, to, rate: data.rate, date: data.date, fetchedAt: Date.now() };
    localStorage.setItem(CACHE_KEY, JSON.stringify(cached));
    calculate();
    renderTimestamp(new Date(cached.fetchedAt), `数据日期 ${data.date}`);
    setStatus("online", "最新汇率");
  } catch (error) {
    if (error.name === "AbortError") return;
    const cache = readCache(from, to);
    if (cache) {
      currentRate = cache.rate;
      calculate();
      renderTimestamp(new Date(cache.fetchedAt), `缓存 · 数据日期 ${cache.date || "未知"}`);
      setStatus("error", "使用缓存");
    } else {
      currentRate = null;
      el.result.textContent = "暂时无法获取";
      el.rateLine.textContent = "请检查网络后重试";
      el.updateTime.textContent = manual ? "刷新失败" : "连接失败";
      setStatus("error", "连接失败");
    }
  } finally {
    el.refreshButton.classList.remove("loading");
  }
}

function readCache(from, to) {
  try {
    const cache = JSON.parse(localStorage.getItem(CACHE_KEY));
    if (cache?.from === from && cache?.to === to && Number.isFinite(cache.rate)) return cache;
  } catch (_) { return null; }
  return null;
}

function renderTimestamp(date, note) {
  const time = new Intl.DateTimeFormat("zh-CN", { month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false }).format(date);
  el.updateTime.textContent = `${note} · 获取于 ${time}`;
}

function normalizeAmountInput() {
  const value = parseAmount(el.amount.value);
  if (Number.isFinite(value)) el.amount.value = new Intl.NumberFormat("zh-CN", { maximumFractionDigits: 4 }).format(value);
}

populateCurrencies();
loadCurrencies();
fetchRate();

el.amount.addEventListener("input", calculate);
el.amount.addEventListener("blur", normalizeAmountInput);
el.fromCurrency.addEventListener("change", () => { updateFlags(); fetchRate(); });
el.toCurrency.addEventListener("change", () => { updateFlags(); fetchRate(); });
el.refreshButton.addEventListener("click", () => fetchRate({ manual: true }));
el.swapButton.addEventListener("click", () => {
  [el.fromCurrency.value, el.toCurrency.value] = [el.toCurrency.value, el.fromCurrency.value];
  updateFlags();
  fetchRate();
});

Object.entries(pickers).forEach(([key, picker]) => {
  picker.trigger.addEventListener("click", () => {
    if (picker.menu.hidden) openCurrencyMenu(key);
    else closeCurrencyMenus();
  });
  picker.search.addEventListener("input", () => renderCurrencyList(key, picker.search.value));
  picker.list.addEventListener("click", event => {
    const option = event.target.closest("[data-code]");
    if (option) chooseCurrency(key, option.dataset.code);
  });
  picker.search.addEventListener("keydown", event => {
    if (event.key === "Escape") closeCurrencyMenus();
    if (event.key === "Enter") {
      const firstOption = picker.list.querySelector("[data-code]");
      if (firstOption) chooseCurrency(key, firstOption.dataset.code);
    }
  });
});

document.addEventListener("click", event => {
  if (!event.target.closest("[data-currency-picker]")) closeCurrencyMenus();
});

setInterval(() => fetchRate(), REFRESH_INTERVAL);
document.addEventListener("visibilitychange", () => { if (!document.hidden) fetchRate(); });
