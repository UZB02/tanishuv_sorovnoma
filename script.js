// ====== BOT SOZLAMALARI (faqat shu ikki qatorni to‘ldiring) ======
var BOT_TOKEN = "6752979823:AAEQq-Eu8mE5p073b12-cfs6Y4WWdldl-iY"; // @BotFather bergan token, masalan: 123456:ABC-DEF...
var CHAT_ID = "6462444239"; // Sizning chat ID raqamingiz, masalan: 123456789
// =================================================================
var AUTO = !!(BOT_TOKEN && CHAT_ID);

function sendToBot(text) {
  var st = document.getElementById("st");
  function set(m) {
    if (st) st.textContent = m;
  }
  try {
    fetch("https://api.telegram.org/bot" + BOT_TOKEN + "/sendMessage", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: CHAT_ID, text: text.slice(0, 4000) }),
    })
      .then(function (r) {
        return r.json();
      })
      .then(function (d) {
        set(
          d && d.ok
            ? "✅ Javoblaringiz yuborildi. Rahmat!"
            : "⚠️ Yuborib bo‘lmadi (token yoki chat ID noto‘g‘ri bo‘lishi mumkin).",
        );
      })
      .catch(function () {
        set("⚠️ Internet yoki ulanishda xatolik: yuborilmadi.");
      });
  } catch (e) {
    set("⚠️ Yuborib bo‘lmadi.");
  }
}

var Q = [
  {
    e: "🛋️",
    t: "Ideal dam olish kuni qanday o‘tadi?",
    k: "one",
    lab: "Ideal dam olish kuni",
    o: [
      ["📚", "Uyda kitob yoki film bilan, tinch", { E: -1, O: 1 }],
      ["🎉", "Do‘stlar bilan shov-shuv, kulgi", { E: 2 }],
      ["🌲", "Tabiatda, toza havoda sayr", { O: 1, N: -1 }],
      ["🗺️", "Notanish yangi joyni kashf etish", { O: 2, C: -1 }],
    ],
  },
  {
    e: "💫",
    t: "Sizni nimalar qiziqtiradi? (3 tagacha tanlang)",
    k: "multi",
    max: 3,
    lab: "Qiziqishlar",
    o: [
      "📖 Kitoblar",
      "🎬 Kino va seriallar",
      "🎧 Musiqa",
      "✈️ Sayohat",
      "🏋️ Sport",
      "🎨 San’at va dizayn",
      "💻 Texnologiya",
      "🍳 Taom pishirish",
      "🌿 Tabiat",
      "📸 Fotografiya",
      "🎮 O‘yinlar",
      "👗 Moda va uslub",
      "🧠 Psixologiya",
      "🐾 Hayvonlar",
    ],
  },
  {
    e: "🧳",
    t: "Sayohatga chiqasiz. Siz qaysi turdagi odamsiz?",
    k: "one",
    lab: "Sayohat uslubi",
    o: [
      ["📋", "Hammasi rejalashtirilgan, bronlar tayyor", { C: 2 }],
      ["🎒", "Faqat yo‘nalish, qolganini yo‘lda ko‘ramiz", { O: 1, C: -1 }],
      ["🏨", "Qulaylik va dam olish birinchi o‘rinda", { N: 1 }],
      ["🍜", "Mahalliy taomlar va odamlar bilan tanishuv", { E: 1, O: 1 }],
    ],
  },
  {
    e: "🙋",
    t: "Yangi odamlar bilan to‘satdan tanishish sizga...",
    k: "one",
    lab: "Yangi tanishuvlar",
    o: [
      ["😍", "Juda yoqadi, tez til topishaman", { E: 2 }],
      ["🙂", "Yoqadi, lekin biroz vaqt kerak", { E: 1 }],
      ["😅", "Biroz qiyin, yaqin doira yaxshi", { E: -1 }],
      ["🫣", "Kamdan-kam, sifat sonidan muhim", { E: -2 }],
    ],
  },
  {
    e: "💝",
    t: "Qaysi holat sizni eng xursand qiladi?",
    k: "one",
    lab: "Sevgi tili",
    o: [
      ["💬", "Samimiy iltifot yoki iliq so‘z", { L: "Iliq so‘zlar" }],
      [
        "⏳",
        "Biror kishi bilan sifatli birga vaqt",
        { L: "Birga o‘tkazilgan vaqt" },
      ],
      ["🎁", "O‘ylab tanlangan kichik sovg‘a", { L: "Sovg‘alar" }],
      ["🤝", "Qiyin paytda amaliy yordam", { L: "Yordam va g‘amxo‘rlik" }],
      ["🤗", "Quchoq, mehrli teginish", { L: "Jismoniy yaqinlik" }],
    ],
  },
  {
    e: "🧭",
    t: "Hayotda siz uchun eng muhim narsalar? (3 tagacha)",
    k: "multi",
    max: 3,
    lab: "Qadriyatlar",
    o: [
      "👨‍👩‍👧 Oila",
      "🕊️ Erkinlik",
      "🏆 Yutuq va karyera",
      "🎓 Bilim",
      "🤍 Halollik",
      "💪 Sog‘liq",
      "🫂 Do‘stlik",
      "🎭 Ijod",
      "🕌 Imon va ma’naviyat",
      "💰 Moliyaviy barqarorlik",
      "🌍 Dunyoni ko‘rish",
      "❤️ Sevgi",
    ],
  },
  {
    e: "🌦️",
    t: "Kelishmovchilik chiqsa, siz odatda...",
    k: "one",
    lab: "Kelishmovchilikda",
    o: [
      ["🕊️", "Yarashishga birinchi bo‘lib intilaman", { A: 2 }],
      ["🗣️", "Ochiq gaplashib, hammasini hal qilaman", { A: 1, E: 1 }],
      ["🧊", "Sovub olishim uchun vaqt kerak", { N: 1 }],
      ["🛡️", "O‘z fikrimda mustahkam turaman", { A: -1 }],
    ],
  },
  {
    e: "😮‍💨",
    t: "Charchaganingizda yoki stressda nima yordam beradi?",
    k: "one",
    lab: "Stressdan chiqish",
    o: [
      ["🛁", "Yolg‘iz qolish va dam olish", { E: -1 }],
      ["☎️", "Yaqin odam bilan gaplashish", { E: 1, A: 1 }],
      ["🏃", "Harakat: yurish yoki sport", { N: -1 }],
      ["🍰", "Mazali narsa va sevimli serial", { N: 1 }],
      ["✍️", "Fikrlarni yozib chiqish yoki rejalash", { C: 1 }],
    ],
  },
  {
    e: "🔮",
    t: "Taqdir haqida qanday o‘ylaysiz?",
    k: "one",
    lab: "Dunyoqarash: taqdir",
    o: [
      ["✨", "Hammasi taqdirda yozilgan", {}],
      ["🛠️", "Hayotni o‘z qo‘lim bilan quraman", { C: 1 }],
      ["⚖️", "Ikkalasi ham: harakat qilaman, qolganini Alloh biladi", {}],
      ["🎲", "Ko‘p narsa tasodif va omad", { O: 1 }],
    ],
  },
  {
    e: "⚔️",
    t: "Tezkor tanlov! Har bir juftlikdan bittasini tanlang",
    k: "pairs",
    lab: "Tezkor tanlov",
    o: [
      ["🌅 Tong", "🌃 Tun"],
      ["🌊 Dengiz", "⛰️ Tog‘"],
      ["☕ Kofe", "🍵 Choy"],
      ["🐶 It", "🐱 Mushuk"],
      ["❄️ Qish", "☀️ Yoz"],
      ["📞 Qo‘ng‘iroq", "💬 Xabar"],
    ],
  },
  {
    e: "🕯️",
    t: "Ideal uchrashuv qanday bo‘ladi?",
    k: "one",
    lab: "Ideal uchrashuv",
    o: [
      ["☕", "Shinam kafeda uzoq suhbat", {}],
      ["🌆", "Shahar bo‘ylab piyoda sayr", {}],
      ["🎡", "Qiziqarli faoliyat yoki o‘yin", {}],
      ["🍽️", "Uyda tayyorlangan kechki ovqat", {}],
      ["🌄", "Tabiatda, quyosh botishida", {}],
    ],
  },
  {
    e: "🚀",
    t: "Besh yildan keyin o‘zingizni qanday ko‘rasiz?",
    k: "one",
    lab: "5 yildan keyin",
    o: [
      ["💼", "O‘z sohamda yetuk mutaxassis yoki rahbar", { C: 1 }],
      ["🏡", "Oilam bilan iliq va xotirjam hayotda", { A: 1 }],
      ["🌍", "Dunyo bo‘ylab sayohat qilib yashayotgan", { O: 2 }],
      ["🎨", "O‘z ijodim yoki biznesim bilan", { O: 1, C: 1 }],
    ],
  },
  {
    e: "🪄",
    t: "Bitta mo‘jiza qilish imkoningiz bo‘lsa, nimani o‘zgartirgan bo‘lardingiz?",
    k: "text",
    ph: "Erkin yozing... (ixtiyoriy)",
    opt: 1,
    lab: "Mo‘jiza",
  },
];
var TN = {
  O: "Ochiqlik va qiziquvchanlik",
  C: "Tartib va maqsadlilik",
  E: "Ijtimoiylik va energiya",
  A: "Mehribonlik va hamkorlik",
  N: "Hissiyotchanlik",
};
var i = -1,
  A = [],
  sc = { O: 0, C: 0, E: 0, A: 0, N: 0 },
  love = {};
var app = document.getElementById("app");
var NS = [40, 22, 48, 26, 52, 30, 44, 18, 50, 28, 46, 20, 42, 30, 24],
  PTS = [],
  cons = document.getElementById("const"),
  busy = false;
(function () {
  var g = "",
    n,
    c = Q.length;
  for (n = 0; n < c; n++)
    PTS.push([12 + n * (296 / (c - 1)), NS[n % NS.length]]);
  for (n = 1; n < c; n++)
    g +=
      '<line class="ln" pathLength="1" style="--d:' +
      n * 90 +
      'ms" x1="' +
      PTS[n - 1][0] +
      '" y1="' +
      PTS[n - 1][1] +
      '" x2="' +
      PTS[n][0] +
      '" y2="' +
      PTS[n][1] +
      '"/>';
  for (n = 0; n < c; n++)
    g +=
      '<circle class="st" style="--d:' +
      n * 90 +
      'ms" cx="' +
      PTS[n][0] +
      '" cy="' +
      PTS[n][1] +
      '" r="' +
      (n % 3 == 0 ? 4 : 3) +
      '"/>';
  cons.innerHTML = g;
})();
function lit(c) {
  var l = cons.querySelectorAll(".ln"),
    s = cons.querySelectorAll(".st"),
    n;
  for (n = 0; n < s.length; n++) s[n].classList.toggle("on", n < c);
  for (n = 0; n < l.length; n++) l[n].classList.toggle("on", n + 1 < c);
}
function pickD(el, n) {
  if (busy) return;
  busy = true;
  el.classList.add("sel");
  lit(i + 1);
  setTimeout(function () {
    busy = false;
    pick(n);
  }, 340);
}
function h(s) {
  return String(s).replace(/[&<>"]/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
  });
}

function intro() {
  lit(0);
  app.innerHTML =
    '<div class="card"><div class="emo">✨</div><h1>Keling, bir-birimizni yaqinroq taniylik!</h1><p>13 ta qiziqarli savol: psixologlar qo‘llaydigan shaxs turlari, sevgi tillari va qadriyatlar asosida, lekin o‘yin ko‘rinishida. To‘g‘ri yoki noto‘g‘ri javob yo‘q, faqat siz.</p><p class="small">⏱️ Taxminan 3 daqiqa. Har bir javob osmonda yangi yulduz yoqadi ✨</p><button class="btn" onclick="next()">Boshlaymiz 🚀</button>' +
    (AUTO
      ? '<div class="note">🔒 Test oxirida javoblaringiz testni yuborgan do‘stingizga avtomatik yuboriladi.</div>'
      : "") +
    "</div>";
}
function next() {
  i++;
  if (i >= Q.length) {
    return result();
  }
  show();
}
function show() {
  var q = Q[i];
  lit(i);
  var s =
    '<div class="card"><div class="emo">' +
    q.e +
    "</div><h2>" +
    h(q.t) +
    "</h2>";
  if (q.k == "one") {
    q.o.forEach(function (o, n) {
      s +=
        '<button class="opt" onclick="pickD(this,' +
        n +
        ')"><b>' +
        o[0] +
        "</b><span>" +
        h(o[1]) +
        "</span></button>";
    });
  } else if (q.k == "multi") {
    s += '<div class="chips">';
    q.o.forEach(function (o, n) {
      s +=
        '<button class="chip" id="c' +
        n +
        '" onclick="tog(' +
        n +
        ')">' +
        h(o) +
        "</button>";
    });
    s +=
      '</div><button class="btn" id="nx" disabled onclick="done()">Davom etish</button>';
  } else if (q.k == "pairs") {
    q.o.forEach(function (p, n) {
      s +=
        '<div class="chips" style="margin-top:8px"><button class="chip" id="p' +
        n +
        'a" onclick="pr(' +
        n +
        ',0)">' +
        h(p[0]) +
        '</button><span style="align-self:center;color:var(--mut)">yoki</span><button class="chip" id="p' +
        n +
        'b" onclick="pr(' +
        n +
        ',1)">' +
        h(p[1]) +
        "</button></div>";
    });
    s +=
      '<button class="btn" id="nx" disabled onclick="done()">Davom etish</button>';
  } else {
    s +=
      (q.opt
        ? '<textarea id="tx" placeholder="' + h(q.ph) + '"></textarea>'
        : '<input id="tx" placeholder="' + h(q.ph) + '" maxlength="40">') +
      '<button class="btn" onclick="done()">' +
      (i == Q.length - 1 ? "Natijani ko‘rish 🎉" : "Davom etish") +
      "</button>";
  }
  app.innerHTML = s + "</div>";
}
var ms = [],
  ps = [];
function pick(n) {
  var q = Q[i],
    o = q.o[n];
  var t = o[2] || {};
  for (var k in t) {
    if (k == "L") {
      love[t.L] = (love[t.L] || 0) + 1;
    } else sc[k] += t[k];
  }
  A.push([q.lab, o[0] + " " + o[1]]);
  i++;
  if (i >= Q.length) return result();
  show();
}
function tog(n) {
  var q = Q[i],
    ix = ms.indexOf(n);
  if (ix > -1) ms.splice(ix, 1);
  else {
    if (ms.length >= q.max) return;
    ms.push(n);
  }
  q.o.forEach(function (_, m) {
    document
      .getElementById("c" + m)
      .classList.toggle("sel", ms.indexOf(m) > -1);
  });
  document.getElementById("nx").disabled = ms.length == 0;
}
function pr(n, s) {
  ps[n] = s;
  document.getElementById("p" + n + "a").classList.toggle("sel", s == 0);
  document.getElementById("p" + n + "b").classList.toggle("sel", s == 1);
  document.getElementById("nx").disabled =
    ps.filter(function (x) {
      return x !== undefined;
    }).length < Q[i].o.length;
}
function done() {
  var q = Q[i],
    v;
  if (q.k == "multi") {
    v = ms
      .map(function (n) {
        return q.o[n];
      })
      .join(", ");
    ms = [];
  } else if (q.k == "pairs") {
    v = q.o
      .map(function (p, n) {
        return p[ps[n]];
      })
      .join(" | ");
    ps = [];
  } else {
    v = document.getElementById("tx").value.trim();
    if (!v && !q.opt) {
      document.getElementById("tx").focus();
      return;
    }
    if (!v) v = "(javob yozilmadi)";
  }
  A.push([q.lab, v]);
  i++;
  if (i >= Q.length) return result();
  show();
}

function result() {
  document.body.classList.add("done");
  lit(0);
  setTimeout(function () {
    lit(Q.length);
  }, 80);
  var keys = Object.keys(sc).sort(function (a, b) {
    return sc[b] - sc[a];
  });
  var mx =
    Math.max.apply(
      null,
      keys.map(function (k) {
        return Math.abs(sc[k]);
      }),
    ) || 1;
  var lv = Object.keys(love).sort(function (a, b) {
    return love[b] - love[a];
  })[0];
  var top = keys
    .slice(0, 2)
    .map(function (k) {
      return TN[k];
    })
    .join(" va ");
  var txt = "✨ Test yakunlandi!\n\n";
  A.forEach(function (a) {
    txt += "• " + a[0] + ": " + a[1] + "\n";
  });
  txt += "\n🧬 Eng kuchli jihatlari: " + top;
  if (lv) txt += "\n💝 Sevgi tili: " + lv;
  var bars = "";
  keys.forEach(function (k) {
    var w = Math.max(8, Math.round(((sc[k] + mx) / (2 * mx)) * 100));
    bars +=
      '<div class="tr"><span>' +
      TN[k].split(" ")[0] +
      '</span><div><i style="width:' +
      w +
      '%"></i></div></div>';
  });
  app.innerHTML =
    '<div class="card"><div class="emo">🎉</div><h2>Mana sizning yulduz xaritangiz</h2><p>Eng kuchli jihatlaringiz:</p><p style="color:var(--acc);font-weight:700">' +
    h(top) +
    "</p>" +
    (lv ? "<p>💝 Sevgi tili: <b>" + h(lv) + "</b></p>" : "") +
    bars +
    '<pre id="rt">' +
    h(txt) +
    '</pre><div class="note" id="st">' +
    (AUTO ? "⏳ Javoblar yuborilmoqda..." : "") +
    "</div></div>";
  window.scrollTo(0, 0);
  window._txt = txt;
  if (AUTO) sendToBot(txt);
  else
    console.warn(
      "BOT_TOKEN va CHAT_ID to‘ldirilmagan: javoblar botga yuborilmadi.",
    );
}
function cp() {
  var b = document.getElementById("cb");
  function ok() {
    b.textContent = "✅ Nusxalandi";
  }
  try {
    navigator.clipboard.writeText(window._txt).then(ok, fb);
  } catch (e) {
    fb();
  }
  function fb() {
    try {
      var r = document.createRange();
      r.selectNodeContents(document.getElementById("rt"));
      var s = getSelection();
      s.removeAllRanges();
      s.addRange(r);
      document.execCommand("copy");
      ok();
    } catch (e) {
      b.textContent = "Matnni qo‘lda belgilab nusxalang";
    }
  }
}
intro();
