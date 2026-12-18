// ============================================================================
// Simple Fish POS v2.0 — Owner & Cashier User Guide Book + Renewal Contact
// ============================================================================

export const SUPPORT_INFO = {
  brand: 'Simple Fish POS',
  phoneDisplay: '09 453735198',
  phoneRaw: '09453735198',
  telUrl: 'tel:09453735198',
  viberUrl: 'viber://chat?number=%2B959453735198',
  telegramUrl: 'https://t.me/simolepos',
  telegramLabel: 'https://t.me/simolepos',
  renewalNote: 'သက်တမ်းတိုးလိုပါက (သို့မဟုတ်) အကူအညီ လိုအပ်ပါက ဆိုင်အမည်နှင့် အသုံးပြုထားသော Gmail ကို ဖုန်း / Viber မှတစ်ဆင့် ပို့ပေးပါခင်ဗျာ။'
};

function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderContactCardHTML(extraTitle = '📞 သက်တမ်းတိုးရန်နှင့် အကူအညီ ဆက်သွယ်ရန်') {
  return `
    <div class="contact-card">
      <div style="font-size:14.5px; font-weight:800; color:#0c4a6e; margin-bottom:6px;">${esc(extraTitle)}</div>
      <div class="contact-row">
        <span>☎️ ဖုန်း / Viber</span>
        <strong style="font-size:14.5px; color:#0f172a;">${esc(SUPPORT_INFO.phoneDisplay)}</strong>
      </div>
      <div class="contact-row">
        <span>✈️ Telegram Channel</span>
        <strong style="font-size:12.5px; color:#0d9488; word-break:break-all;">${esc(SUPPORT_INFO.telegramLabel)}</strong>
      </div>
      <div style="font-size:12px; color:#475569; margin-top:8px; line-height:1.6;">
        ${esc(SUPPORT_INFO.renewalNote)}
      </div>
      <div class="contact-actions">
        <a href="${SUPPORT_INFO.telUrl}" class="btn btn-sm btn-primary" style="text-decoration:none;">📞 ဖုန်းခေါ်မည်</a>
        <a href="${SUPPORT_INFO.viberUrl}" class="btn btn-sm btn-teal" style="text-decoration:none;">💬 Viber ပို့မည်</a>
        <a href="${SUPPORT_INFO.telegramUrl}" target="_blank" rel="noopener" class="btn btn-sm btn-gold" style="text-decoration:none;">✈️ Telegram</a>
        <button type="button" class="btn btn-sm btn-outline" data-copy-phone="${esc(SUPPORT_INFO.phoneRaw)}">📋 နံပါတ် Copy ကူး</button>
      </div>
    </div>
  `;
}

const GUIDE_CHAPTERS = [
  {
    id: 'ch1',
    title: '၁။ စတင်အသုံးပြုနည်း (Login, Owner/Cashier &amp; Phone/Tablet Mode)',
    keywords: 'login google owner cashier phone tablet mode password',
    steps: [
      'App ကို ဖွင့်ပြီး <b>Google Account ဖြင့် ဝင်ရောက်မည်</b> ခလုတ်ကို နှိပ်၍ ဆိုင်ပိုင်ရှင် Gmail ဖြင့် ဝင်ရောက်ပါ။ (အင်တာနက်မရှိချိန် Email ဖြင့် ဝင်ပြီး Offline ဆက်သုံးနိုင်ပါသည်)',
      '<b>Owner Mode</b> တွင် ငါး/ပစ္စည်း အရင်းဈေး၊ အသားတင်အမြတ်၊ ဆိုင်ခွဲပေါင်းချုပ်၊ Excel ထုတ်ခြင်းနှင့် Password ပြောင်းခြင်း အားလုံးကို မြင်တွေ့ စီမံနိုင်ပါသည်။',
      '<b>Cashier Mode</b> သို့ ပြောင်းလိုက်ပါက အရင်းဈေးနှင့် အမြတ်များကို ဖျောက်ထားပေးပြီး အဝင်အထွက်၊ ငါးသေစာရင်းနှင့် ဘောင်ချာ ပြင်/ဖျက်တိုင်း Owner Password ထည့်မှသာ ခွင့်ပြုပါသည်။',
      'အပေါ်ဘားရှိ <b>📱 Phone Mode / 📟 Tablet Mode</b> ခလုတ်ဖြင့် ဖုန်း (သို့မဟုတ်) Tablet မျက်နှာပြင်နှင့် ကွက်တိကျသော ပုံစံကို တစ်ချက်နှိပ် ပြောင်းနိုင်ပါသည်။'
    ],
    tip: 'မူလ Owner Password မှာ <b>1234</b> ဖြစ်ပါသည်။ ဆိုင်စသုံးချိန်တွင် <b>⚙️ ဆိုင်ခွဲ &amp; Password</b> Tab မှ မိမိစိတ်ကြိုက် စကားဝှက်အသစ် (အနည်းဆုံး ၄ လုံး) သို့ ပြောင်းထားပါ။'
  },
  {
    id: 'ch2',
    title: '၂။ POS အရောင်းဖွင့်နည်း (ရေချို/ရေငန် Filter၊ % လျှော့ဈေး &amp; Hold Order)',
    keywords: 'pos sale cart water fresh marine equip discount percent hold order cash credit kbzpay',
    steps: [
      '<b>🧾 POS အရောင်း</b> Tab တွင် <b>ရေချို / ရေငန် / ပစ္စည်း-စက်</b> ခလုတ်များနှင့် အုပ်စု Chip များဖြင့် အမြန်ရှာနိုင်သလို Tank No. (ဥပမာ - <i>T-01</i>)၊ ငါးအမည် သို့မဟုတ် Barcode Scan ဖတ်၍ တန်းထည့်နိုင်ပါသည်။',
      'ငါးအကောင်ရေ သို့မဟုတ် လေပိုက်ပေ အရေအတွက်များများ ရောင်းလိုပါက ခြင်းတောင်းအလယ်ရှိ <b>ဂဏန်းခလုတ်</b> ကို နှိပ်၍ တိုက်ရိုက် ရိုက်ထည့်နိုင်ပါသည်။',
      'ဖောက်သည်ဖက်မှ အထူးလျှော့ဈေးတောင်းလျှင် <b>5% / 10% / 15%</b> အမြန်ခလုတ်များဖြင့် Discount ကို ချက်ချင်း တွက်နိုင်ပါသည်။',
      'ဝယ်သူ နောက်ထပ်ငါး/အပင် ရွေးနေချိန်တွင် <b>⏸️ ခဏဆိုင်းမည်</b> နှိပ်ထားပြီး နောက်ဝယ်သူကို အရင်ရောင်းနိုင်ပါသည်။',
      'ဘောင်ချာမှတ်ချက် (ဥပမာ - <i>အောက်ဆီဂျင်အိတ်ထည့်ပြီး / အိမ်ရောက် ရေညှိ ၃၀ မိနစ်စိမ်ပါ</i>) ရေးပြီး <b>✅ အရောင်းအတည်ပြုမည် &amp; ဘောင်ချာထုတ်မည်</b> နှိပ်ပါ။'
    ],
    tip: '<b>Credit (အကြွေး)</b> ဖြင့် ရောင်းချပါက <b>ဝယ်သူအမည်</b> ကို တိတိကျကျ ရိုက်ထည့်ပေးပါ။ အကြွေးစာရင်းထဲ အလိုအလျောက် ဝင်သွားပါမည်။'
  },
  {
    id: 'ch3',
    title: '၃။ ပြင်ပ Barcode Scanner ချိတ်ဆက်နည်း (USB / 2.4GHz / Bluetooth)',
    keywords: 'barcode scanner bluetooth usb otg 2.4ghz xprinter sunmi zebra honeywell netum syble eyoyo hid keyboard',
    steps: [
      '<b>Wired USB Scanner:</b> ဖုန်း/Tablet တွင် OTG ခေါင်းခံ ချိတ်၍ USB ကြိုးထိုးပါ။',
      '<b>2.4GHz Wireless Scanner:</b> Scanner ပါလာသော USB Dongle လေးကို OTG မှတစ်ဆင့် ထိုးပါ။',
      '<b>Bluetooth Scanner:</b> ဖုန်း <b>Settings → Bluetooth</b> တွင် Scanner ကို Pair ချိတ်ဆက်ပါ (Scanner အများစုတွင် <b>HID Mode</b> ဖြစ်ရပါမည်)။',
      '<b>POS အရောင်း</b> စာမျက်နှာတွင် Search Box ကို နှိပ်ထားစရာမလိုဘဲ ငါးကန် Tag သို့မဟုတ် ငါးစာဘူး Barcode ကို တိုက်ရိုက် <b>"တီ"</b> ခနဲ ဖတ်ရုံဖြင့် ခြင်းတောင်းထဲ တန်းဝင်ပါမည်။',
      '<b>⚙️ Scanner စမ်းသပ်</b> ခလုတ်ကို နှိပ်၍ အမြန်နှုန်း (Auto / Fast / Slow BT) နှင့် အသံ/တုန်ခါမှုကို စိတ်ကြိုက် ချိန်ညှိနိုင်ပါသည်။'
    ],
    tip: 'Scanner ချိတ်ထားချိန် <b>ဖုန်း Keyboard ပျောက်သွားပါက:</b> Android <b>Settings → System / Languages &amp; Input → Physical Keyboard → Show on-screen keyboard</b> ကို <b>ON</b> ဖွင့်ပါ။ Physical Keyboard ဘာသာစကားကို <b>English (US)</b> ထားပါ။'
  },
  {
    id: 'ch4',
    title: '၄။ ဖုန်း / Tablet ကင်မရာဖြင့် Barcode Scan ဖတ်နည်း',
    keywords: 'camera scan flashlight torch gallery photo continuous mode glass reflection',
    steps: [
      '<b>POS အရောင်း</b> (သို့မဟုတ်) <b>🐠 ငါးနှင့် ပစ္စည်းစာရင်း</b> Tab ရှိ <b>📷 Scan</b> ခလုတ်ကို နှိပ်ပါ။',
      'ပထမအကြိမ် ဖွင့်ချိန်တွင် <b>Camera Permission → Allow</b> ကို နှိပ်ပေးပါ။',
      '<b>🔁 ဆက်တိုက် Scan: ON</b> ထားပါက ကင်မရာ မပိတ်ဘဲ ငါးအစာဘူး၊ ဆေးဘူးနှင့် Tank Tag များကို ဆက်တိုက် ထည့်နိုင်ပါသည်။',
      'ဆိုင်ထဲ မှောင်နေပါက <b>🔦 မီးဖွင့်</b> ခလုတ်နှင့် ဓာတ်ပုံ/Viber ပုံထဲမှ ဖတ်လိုပါက <b>🖼️ ပုံမှ Scan ဖတ်</b> ခလုတ်ကို သုံးနိုင်ပါသည်။'
    ],
    tip: 'မှန်ငါးကန်အလင်းပြန်ခြင်းကြောင့် မဖတ်မိပါက ကင်မရာကို အနည်းငယ် စောင်းချိန်ကြည့်ပါ။ ထိုင်း/ဂျပန်/တရုတ် ငါးစာဘူးများမှ UPC-A (၁၂ လုံး) နှင့် EAN-13 (၁၃ လုံး) တို့ကို စနစ်က အလိုအလျောက် ကိုက်စစ်ပေးပါသည်။'
  },
  {
    id: 'ch5',
    title: '၅။ ငါးကန်ရှေ့ကပ် Tag / Barcode စတစ်ကာ ထုတ်နည်း &amp; Price Check',
    keywords: 'label sticker tank tag print ean13 code128 generate price check ဈေးနှုန်းစစ် ph temp',
    steps: [
      'မူရင်း Barcode မပါသော သက်ရှိငါး၊ ရေအောက်အပင်၊ ကျောက်တုံးနှင့် ခွဲရောင်းငါးစာထုပ်များအတွက် <b>⚡ ကုဒ်ထုတ်</b> နှိပ်ပါက GS1 <b>203...</b> ဂဏန်း ၁၃ လုံး Barcode အလိုအလျောက် ထုတ်ပေးပါမည်။',
      '<b>🏷️ စတစ်ကာထုတ်မည်</b> (သို့မဟုတ် ပစ္စည်းတစ်ခုချင်းဘေး <b>🏷️</b>) ကို နှိပ်ပြီး <b>ငါးကန်နံပါတ် &amp; ရေအမျိုးအစား</b>၊ <b>ဆိုဒ်/Grade/အရောင်</b>၊ <b>သက်တမ်းကုန်ရက်</b>၊ ရောင်းဈေးနှင့် Copies ရွေးကာ Print ထုတ်ကပ်နိုင်ပါသည်။',
      '<b>💰 ဈေးစစ် Mode</b> ဖွင့်ပြီး Scan ဖတ်ပါက ခြင်းတောင်းထဲ မထည့်ဘဲ <b>ရောင်းဈေး၊ ငါးကန်နံပါတ်၊ ရေအမျိုးအစား၊ လက်ကျန်နှင့် Expiry</b> ကို ကြီးကြီးပြသပေးပါသည်။'
    ],
    tip: 'ရေစိုလွယ်သော ငါးကန်မှန်ပေါ်ကပ်ရန် PVC/Waterproof Sticker သို့မဟုတ် Laminate ကတ်ပြားဖြင့် ထုတ်ကပ်ပါ။ ၁ မျိုးတည်းဆိုပါက <b>⬇️ SVG သိမ်းမည်</b> ဖြင့် Label Printer App ထဲ ပို့ထုတ်နိုင်ပါသည်။'
  },
  {
    id: 'ch6',
    title: '၆။ အလှမွေးငါး၊ ရေအောက်အပင်၊ ငါးစာ/ဆေး၊ ယူနစ်ခွဲရောင်း &amp; Expiry',
    keywords: 'preset fish food plant filter heater brand unit split lot box roll foot dozen pair expiry mortality',
    steps: [
      '<b>🐠 ငါးနှင့် ပစ္စည်းစာရင်း</b> Tab ရှိ <b>⚡ အလှမွေးငါးနှင့် ငါးကန်ပစ္စည်းအစုံ (၅၂ မျိုး) ၁-ချက်နှိပ်ထည့်မည်</b> ဖြင့် ငါး၊ အပင်၊ အစာ၊ ဆေး၊ မီး၊ ရေစစ်၊ အောက်ဆီဂျင်စက်များကို တစ်ချက်နှိပ် ထည့်နိုင်ပါသည်။',
      'တံဆိပ်အသစ် (Sobo, SunSun, Atman, Hikari, Tetra, API, Seachem စသည်)၊ <b>Tank No. (T-01...)</b>၊ <b>ရေချို/ရေငန်/ပစ္စည်း</b> နှင့် <b>အပူချိန်/pH မှတ်ချက်</b> တို့ကို စိတ်ကြိုက် Manual ရိုက်ထည့်နိုင်ပါသည်။',
      '<b>📦 ခွဲရောင်း:</b> ၁ အိတ်/Lot (ကောင် ၁၀၀)၊ ၁ ခွေ (ပေ ၁၀၀ လေပိုက်) သို့မဟုတ် ၁ ဖာ/ဒါဇင် မှ အသေးဆုံး <b>၁ ကောင် / ၁ စုံ (Pair) / ၁ ပေ / ၁ ထုပ်သေး</b> သို့ အရင်းဈေးအချိုးကျ ခွဲရောင်းနိုင်ပါသည်။',
      '<b>သက်တမ်းကုန်ရက် (Expiry):</b> ငါးစာ၊ ရေသန့်ဆေး၊ ဘက်တီးရီးယားဆေးရည်များ ရက် ၄၅ ရက်အတွင်း သက်တမ်းကုန်မည်ဆိုပါက KPI နှင့် ကတ်ပေါ်တွင် အလိုအလျောက် သတိပေးပါသည်။'
    ],
    tip: 'အဝင်စာရင်း၊ ရောင်းဈေးနှင့် ဘောင်ချာ ပြင်/ဖျက်တိုင်း <b>Owner Password</b> ထည့်မှသာ ခွင့်ပြုပါသည်။'
  },
  {
    id: 'ch7',
    title: '၇။ ငါးကန်ဆင် / ရှားပါးငါးအော်ဒါ (AQO-...) နှင့် ငါးသေစာရင်း (Mortality)',
    keywords: 'aqo aquarium setup order deposit ticket mortality dead fish disease quarantine tank broken',
    steps: [
      '<b>🛠️ ကန်ဆင် / အော်ဒါ</b> Tab တွင် မှန်ကန်ဆင်/ရေစစ်တပ်ဆင်မှု၊ ရေလဲဝန်ဆောင်မှု သို့မဟုတ် ရှားပါးငါး (Arowana / Discus စသည်) ကြိုမှာ စရန်ငွေ (Deposit) ကို မှတ်တမ်းတင်ပါ။',
      'သိမ်းလိုက်သည်နှင့် <b>AQO-...</b> Barcode လက်မှတ် ရရှိပြီး <b>🏷️ လက်မှတ်</b> ထုတ်ပေးနိုင်ပါသည်။ ပစ္စည်းလာယူ/ကန်ဆင်ပြီးချိန် <b>POS အရောင်း</b> မှ Scan ဖတ်၍ စရန်နုတ်ကာ ကျန်ငွေတန်းရှင်းနိုင်ပါသည်။',
      '<b>⚠️ ငါးသေ / ပျက်စီး</b> Tab တွင် သက်ရှိငါးသေဆုံးမှု၊ Quarantine ရောဂါဆုံးရှုံးမှု၊ မှန်ကန်/မီးချောင်းကွဲနှင့် ဆေးသက်တမ်းလွန်များကို Owner Password ဖြင့် နုတ်ပါက အသားတင်အမြတ်ထဲ တိကျစွာ ထည့်တွက်ပေးပါသည်။'
    ],
    tip: '<b>AQO-...</b> ငွေရှင်းချိန် <b>Credit</b> ရွေးပါက စရန်နုတ်ပြီး <b>ကျန်ငွေကိုသာ</b> အကြွေးစာရင်းထဲ ထည့်ပေးပါသည်။'
  },
  {
    id: 'ch8',
    title: '၈။ ဘောင်ချာထုတ်နည်း (Bluetooth / Wi-Fi / USB Printer &amp; Viber)',
    keywords: 'receipt print printer bluetooth wifi usb viber',
    steps: [
      'အရောင်းအတည်ပြုပြီးသည်နှင့် ဘောင်ချာပုံစံ ပွင့်လာပါမည်။ (ဘောင်ချာဟောင်းများကိုလည်း မှတ်တမ်းဇယားမှ <b>🖨️ ဘောင်ချာ</b> နှိပ်၍ ပြန်ထုတ်နိုင်ပါသည်)',
      '<b>🔵 Bluetooth Printer ဖြင့် ထုတ်မည်:</b> Thermal 58mm / 80mm Bluetooth Printer အား ဖုန်း Bluetooth တွင် Pair လုပ်ပြီး နှိပ်ထုတ်ပါ။',
      '<b>🖨️ Wi-Fi / USB / Android Printer:</b> စက်ပစ္စည်း၏ System Print မှတစ်ဆင့် Wi-Fi / USB / A4 Printer များဖြင့် ထုတ်နိုင်ပါသည်။',
      '<b>📲 Viber / Messenger သို့ ပို့မည်:</b> စာရွက်မလိုဘဲ ဝယ်သူဖုန်းထဲသို့ ဘောင်ချာစာသား တိုက်ရိုက်ပို့နိုင်ပါသည်။'
    ],
    tip: 'Firmware တွင် မြန်မာ Font မပါသော Bluetooth Printer များ၌ စာလုံးလွဲတတ်သဖြင့် <b>Wi-Fi / USB / Android Printer</b> (Android System Print) ကို သုံးခြင်းက အများအားဖြင့် ပိုမိုသပ်ရပ်ပါသည်။'
  },
  {
    id: 'ch9',
    title: '၉။ ဆိုင်ခွဲစီမံခြင်း၊ Stock လွှဲပြောင်း၊ စရိတ်၊ အကြွေးနှင့် Excel ထုတ်နည်း',
    keywords: 'branch transfer expense credit receivable excel report backup',
    steps: [
      '<b>⚙️ ဆိုင်ခွဲ &amp; Password</b> Tab တွင် ဆိုင်ခွဲအရေအတွက်ကို မိမိစိတ်ကြိုက် ထပ်တိုး / အမည်ပြင် / ဖျက်နိုင်ပါသည်။',
      '<b>🚚 ဆိုင်ခွဲလွှဲပြောင်း</b> Tab ဖြင့် ဆိုင်(၁) မှ ဆိုင်(၂) သို့ ငါး/ပစ္စည်းလွှဲပါက နှစ်ဆိုင်လုံး၏ လက်ကျန် အော်တို တိုး/လျော့ ပေးပါသည်။',
      '<b>💸 စရိတ် &amp; အကြွေး</b> Tab တွင် မီတာခ၊ အောက်ဆီဂျင်အိုးဖြည့်ခ၊ ငါးသယ်ယူခနှင့် Customer အကြွေး <b>ခွဲဆပ် / အပြေဆပ်</b> မှတ်တမ်းများ သိမ်းနိုင်ပါသည်။',
      '<b>📊 Excel ထုတ်မည်:</b> နှိပ်လိုက်ပါက <b>Barcode၊ Tank No.၊ ရေအမျိုးအစား၊ ဆိုဒ်/Grade၊ သက်တမ်းကုန်ရက်၊ ငါးသေဆုံးရှုံးမှုနှင့် AQO-... အော်ဒါ</b> အားလုံးပါဝင်သော <code>.xlsx</code> ဖိုင် ထွက်လာပါမည်။'
    ],
    tip: 'လကုန်တိုင်း Excel ဖိုင်တစ်ကြိမ် ထုတ်သိမ်းထားခြင်းဖြင့် မိမိစာရင်းများကို ဖုန်း/Google Drive ထဲတွင် Backup အဖြစ် သိမ်းဆည်းထားနိုင်ပါသည်။'
  },
  {
    id: 'ch10',
    title: '၁၀။ Internet ပိတ်ထားချိန် Offline သုံးနည်းနှင့် Cloud Sync',
    keywords: 'offline online sync internet backup',
    steps: [
      'မီးပျက်ခြင်း၊ လိုင်းပြတ်ခြင်း ဖြစ်ပေါ်ပါက အပေါ်ဘားတွင် <b>● Offline</b> ဟု ပြသနေပါမည်။',
      'ထိုအချိန်တွင်ပင် <b>Barcode Scan၊ အရောင်းအဝယ်၊ ကန်ဆင်အော်ဒါ၊ ငါးသေစာရင်းနှင့် ဘောင်ချာထုတ်ခြင်း</b> အားလုံးကို ပုံမှန်အတိုင်း ချက်ချင်း ဆက်သုံးနိုင်ပါသည်။',
      'Internet ပြန်ဖွင့်လိုက်သည်နှင့် ဖုန်းထဲတွင် သိမ်းထားသမျှ စာရင်းအားလုံး Cloud ထဲသို့ အလိုအလျောက် <b>Sync</b> ပြန်တင်ပေးပါသည်။'
    ],
    tip: 'အပေါ်ဘားတွင် <b>Offline (3)</b> ကဲ့သို့ နံပါတ်ပြနေပါက Sync တင်ရန်ကျန်သော စာရင်းဖြစ်ပါသည်။ <b>Internet ပြန်ဖွင့်ပြီး ● Sync</b> ပြန်ဖြစ်သည်အထိ App Data ကို Clear မလုပ်ပါနှင့်။'
  }
];

const FAQ_ITEMS = [
  {
    q: 'Q: Barcode Scanner ချိတ်ထားပြီးနောက် ဖုန်းပေါ်က Keyboard ပျောက်သွားပါတယ်။ ဘယ်လိုပြန်ဖော်ရမလဲ?',
    a: 'ဖုန်း Settings → System (သို့) General Management → Languages &amp; Input → Physical Keyboard → Show on-screen keyboard ကို ON ဖွင့်ပေးပါ။'
  },
  {
    q: 'Q: Scanner ဖတ်လိုက်တဲ့အခါ မြန်မာဂဏန်း ၀–၉ ဝင်နေပြီး ရှာမတွေ့ဖြစ်နေပါတယ်။',
    a: 'ဤ App က မြန်မာဂဏန်း ၀–၉ ကို 0–9 အဖြစ် အလိုအလျောက် ပြောင်းဖတ်ပေးပါသည်။ အကောင်းဆုံးရလဒ်အတွက် Physical Keyboard ဘာသာစကားကို English (US) ပြောင်းထားပါ။'
  },
  {
    q: 'Q: Bluetooth Scanner နဲ့ Scan ဖတ်လိုက်ရင် စာလုံးပြတ်နေပါတယ်။',
    a: 'POS အရောင်းရှိ ⚙️ Scanner စမ်းသပ် ခလုတ်ကို နှိပ်ပြီး Speed Mode ကို Auto မှ <b>Slow (175ms)</b> သို့ ပြောင်း၍ သိမ်းဆည်းပါ။'
  },
  {
    q: 'Q: ကင်မရာ Scan နှိပ်ရင် မပွင့်ဘဲ Error ပြနေပါတယ်။',
    a: 'ဖုန်း Settings → Apps → Simple Fish POS → Permissions → Camera → <b>Allow only while using the app</b> ရွေးပြီး App ကို ပြန်ဖွင့်ပါ။'
  },
  {
    q: 'Q: ငါးကန်ဆင်/အော်ဒါလက်မှတ် (AQO-...) ကို POS မှာ Scan ဖတ်ရင် ဘာဖြစ်မလဲ?',
    a: 'သက်ဆိုင်ရာ ဖောက်သည်အချက်အလက်ကို ရှာတွေ့ပြီး စရန်နုတ်ကာ ကျန်ငွေရှင်း &amp; ဘောင်ချာထုတ်ရန် ချက်ချင်း ဖွင့်ပေးပါမည်။'
  },
  {
    q: 'Q: ငါးအမည်/Tank No. ရှာတဲ့အကွက်မှာ စာရိုက်နေစဉ် Keyboard ပျောက်သွားပါသလား?',
    a: 'မပျောက်ပါ။ Search Input တွင် စာရိုက်ချိန် ငါးကတ်/ဇယားကိုသာ ပြန်ဆွဲပေးပြီး Cloud Sync ဝင်ချိန် စာရိုက်နေပါက rebuild ကို ခဏဆိုင်းထားသည့် စနစ်ဖြင့် တည်ဆောက်ထားပါသည်။'
  }
];

function buildGuideListMarkup(searchQuery = '') {
  const q = String(searchQuery || '').trim().toLowerCase();
  const chapters = GUIDE_CHAPTERS.filter((ch) => {
    if (!q) return true;
    return `${ch.title} ${ch.keywords} ${ch.steps.join(' ')} ${ch.tip}`.toLowerCase().includes(q);
  });
  const faqs = FAQ_ITEMS.filter((f) => !q || `${f.q} ${f.a}`.toLowerCase().includes(q));

  if (chapters.length === 0 && faqs.length === 0) {
    return `<p style="font-size:12.5px; color:#64748b;">ရှာဖွေသော ခေါင်းစဉ် မတွေ့ပါ</p>`;
  }

  return `
    ${chapters.map((ch, idx) => `
      <details class="guide-card" ${idx === 0 || q ? 'open' : ''}>
        <summary><span>${ch.title}</span><span>▾</span></summary>
        <div class="guide-body">
          ${ch.steps.map((st, sIdx) => `<div class="guide-step"><b>${sIdx + 1}.</b> ${st}</div>`).join('')}
          ${ch.tip ? `<div class="guide-tip">💡 <b>အကြံပြုချက်:</b> ${ch.tip}</div>` : ''}
        </div>
      </details>
    `).join('')}
    ${faqs.length > 0 ? `
      <details class="guide-card" ${q ? 'open' : ''}>
        <summary><span>❓ အမေးများသော ပြဿနာများနှင့် ဖြေရှင်းနည်း (FAQ)</span><span>▾</span></summary>
        <div class="guide-body">
          ${faqs.map((f) => `
            <div class="faq-item">
              <div style="font-weight:800; color:#0f172a;">${f.q}</div>
              <div style="color:#334155; margin-top:2px;">${f.a}</div>
            </div>
          `).join('')}
        </div>
      </details>
    ` : ''}
  `;
}

export function renderGuideBookHTML(searchQuery = '') {
  return `
    ${renderContactCardHTML('📞 သက်တမ်းတိုးရန်နှင့် အကူအညီ ဆက်သွယ်ရန်')}

    <div class="card">
      <div class="card-title">
        <span>📖 Simple Fish POS အသုံးပြုနည်း လမ်းညွှန်စာအုပ်</span>
        <span class="badge badge-active">Owner &amp; Cashier Guide</span>
      </div>
      <div class="field" style="margin-bottom:10px;">
        <input id="guide-search-inp" type="text" placeholder="🔍 လမ်းညွှန် ရှာဖွေရန် (ဥပမာ - Barcode, Tank, AQO, Printer, Offline)..." value="${esc(searchQuery)}" />
      </div>
      <div id="guide-list-area">${buildGuideListMarkup(searchQuery)}</div>
    </div>
  `;
}

export function bindGuideEvents(container, toastFn) {
  if (!container) return;
  container.querySelectorAll('[data-copy-phone]').forEach((btn) => {
    btn.onclick = async () => {
      const phone = btn.dataset.copyPhone;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(phone);
          if (toastFn) toast(`📋 ဖုန်းနံပါတ် (${phone}) Copy ကူးပြီးပါပြီ`);
          return;
        }
      } catch (e) {}
      if (toastFn) toast(`☎️ ${phone}`);
    };
  });

  const inp = container.querySelector('#guide-search-inp');
  if (inp) {
    inp.addEventListener('input', (e) => {
      const listEl = container.querySelector('#guide-list-area');
      if (listEl) listEl.innerHTML = buildGuideListMarkup(e.target.value);
    });
  }
}

export function openQuickGuideModal(toastFn) {
  const modal = document.createElement('div');
  modal.className = 'modal-backdrop';
  modal.innerHTML = `
    <div class="modal-box wide">
      <div class="card-title">
        <span>📖 အသုံးပြုနည်း လမ်းညွှန် &amp; ဆက်သွယ်ရန်</span>
        <button id="qg-close" class="btn btn-xs btn-outline">✕ ပိတ်မည်</button>
      </div>
      <div id="qg-body">${renderGuideBookHTML('')}</div>
    </div>
  `;
  document.body.appendChild(modal);
  bindGuideEvents(modal.querySelector('#qg-body'), toastFn);
  modal.querySelector('#qg-close').onclick = () => modal.remove();
  modal.onclick = (e) => {
    if (e.target === modal) modal.remove();
  };
}

// END OF src/guide.js
