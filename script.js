let currentLang = localStorage.getItem("site_lang") || "ar";

// Tüm parfümlerin Türkçe/Latin yazılışları
const perfumeTranslationsTR = {
    // --- عطورات السلطان (Sultan Parfümleri) ---
    "نار كوتيك": "Narcotique",
    "سلفر سنت": "Silver Scent",
    "غبار الذهب": "Altın Tozu (Ghubar Al Dhahab)",
    "كول وتر": "Cool Water",
    "اكواد جيو": "Acqua di Gio",
    "تايغر بولغاري": "Bvlgari Tygar",
    "بلاتنيوم ايغوست": "Platinum Egoiste",
    "غود اوف فاير": "God of Fire",
    "دولشي غابانا ذاوان": "Dolce & Gabbana The One",
    "سوسبيرو ايربابورا": "Sospiro Erba Pura",
    "سوسبيرو فيبراتو": "Sospiro Vibrato",
    "نيشان هيجفات": "Nishane Hacivat",
    "هالتن ديمارلي": "Parfums de Marly Haltane",
    "بوس ذا سنت الكسير": "Boss The Scent Elixir",
    "انفكتوس فيكتوري": "Invictus Victory",
    "انفكتوس اونيكس": "Invictus Onyx",
    "سلفر كريد": "Creed Silver Mountain",
    "روج بكارات": "Baccarat Rouge 540",
    "ابرهيموفيتش زلاتان": "Zlatan Ibrahimovic",
    "الشهبندر": "Şehbender",
    "لاكوست بلاك": "Lacoste Black",
    "لاكوست بلانك": "Lacoste Blanc",
    "لاكوست 12/12": "Lacoste 12.12",
    "لاكوست وايت": "Lacoste White",
    "لاكوست ريد": "Lacoste Red",
    "لاكوست شالنج": "Lacoste Challenge",
    "توم فورد توباكو فانيليا": "Tom Ford Tobacco Vanille",
    "لاكوست اسنشال": "Lacoste Essential",
    "كريد افنتوس": "Creed Aventus",
    "بربري هيرو": "Burberry Hero",
    "لامبرغيني": "Lamborghini",
    "اكسنتو سوسبيرو": "Sospiro Accento",
    "لومال": "Le Male",
    "روما": "Roma",
    "فياغرا": "Viagra",
    "تومي": "Tommy",
    "زهرة الخليج": "Körfez Çiçeği",
    "ون مان شو": "One Man Show",
    "سترونغر وذ يو انتسلي": "Stronger With You Intensely",
    "بربريس": "Burberry",
    "فوياج": "Voyage",
    "ايروس فرازتشي": "Versace Eros",
    "اترنتي": "Eternity",
    "كينزو اخضر": "Kenzo Yeşil",
    "ازارو كروم": "Azzaro Chrome",
    "هوغو اكسنريم": "Hugo Extreme",
    "اديداس": "Adidas",
    "رويال بلو": "Royal Blue",
    "سكي ون": "CK One",
    "دنهيل ديزاير": "Dunhill Desire",
    "فرنكوفيري": "Franco Ferri",
    "لابيدوس": "Lapidus",
    "سوفاج ديور": "Dior Sauvage",
    "مون بلان لجند": "Montblanc Legend",
    "بلاك اكس لكيزس": "Black XS",
    "ماليزيا": "Malizia",
    "اسكيب": "Escape",
    "بلوفورمان": "Blue For Men",
    "بوس باتلد": "Boss Bottled",
    "BMW": "BMW",
    "VIP": "VIP",
    "سكليبشر": "Sculpture",
    "قاهر النساء": "Qahir Al Nisa",
    "كارون": "Caron",
    "سيكار": "Cigar",
    "باي جفنشي": "Givenchy Pi",
    "نايت فلابت": "Night Flight",
    "ازارو وانتيد": "Azzaro Wanted",
    "دنهيل لندن": "Dunhill London",
    "لوكي مان": "Lucky Man",
    "شانيل بلو": "Bleu de Chanel",
    "ون مليون": "1 Million",
    "بلوجينز": "Blue Jeans",
    "دولشي غابانا": "Dolce & Gabbana",

    // --- عطورات الخليجية (Körfez Parfümleri) ---
    "شاهين غولد": "Shaheen Gold",
    "القيم سيلفر": "Al Qayyim Silver",
    "عود مود الكسير": "Oud Mood Elixir",
    "عود مود تذكر": "Oud Mood Reminiscence",
    "خمرة قهوة": "Khamrah Qahwa",
    "خمرة لطافة": "Lattafa Khamrah",
    "فخر اللطافة اكستريت": "Fakhar Lattafa Extrait",
    "فخر اللطافة نسائي": "Fakhar Lattafa Kadın",
    "يارا زهري": "Yara Pink",
    "رائد غولد": "Ra'ed Gold",
    "رائد سيلفر": "Ra'ed Silver",
    "هيا": "Haya",
    "القائد": "Al Qaed",
    "أسد اسود": "Lattafa Asad"
};

const i18n = {
    ar: {
        langBtn: "TR",
        pageTitle: "عطورات السلطان | الكتالوج",
        heroSlogan: "عبق الأصالة، وسحر الحاضر",
        heroDesc: "نقدم لكم تشكيلة فاخرة من العطور ، مصممة خصيصاً لتعكس شخصيتك وتدوم طويلاً لترافقك في كل لحظاتك.",
        heroBtn: "تصفح التشكيلة",
        offerBadge: "\u{1F525} عرض الافتتاح الحصري",
        offerTitle: "اختر 4 عطور فاخرة بـ 1000 TL فقط!",
        offerSubtitle: 'بمناسبة افتتاح متجرنا الإلكتروني، اختر أي 4 عطور من التشكيلة مع <strong>شحن مجاني لكافة الولايات</strong>.',
        offerP1: "اسم العطر الأول...",
        offerP2: "اسم العطر الثاني...",
        offerP3: "اسم العطر الثالث...",
        offerP4: "اسم العطر الرابع...",
        offerAddress: "أدخل عنوان الاستلام بالتفصيل (للكارجو)...",
        offerBtn: "تأكيد طلب باقة الافتتاح عبر واتساب (1000 TL)",
        searchPlaceholder: "\u{1F50D} ابحث عن اسم العطر هنا...",
        catSultan: "عطورات السلطان",
        catKhaleeji: "عطورات الخليجية",
        cardAddress: "أدخل عنوان الاستلام هنا...",
        cardBtn: "طلب عبر واتساب",
        footerCopy: "جميع الحقوق محفوظة © لعطورات السلطان 2026"
    },
    tr: {
        langBtn: "AR",
        pageTitle: "SULTAN PARFÜM | Katalog",
        heroSlogan: "Asaletin Kokusu, Bugünün Büyüsü",
        heroDesc: "Kişiliğinizi yansıtmak ve her anınıza uzun süre eşlik etmek için özel olarak tasarlanmış seçkin parfüm koleksiyonumuzu sunuyoruz.",
        heroBtn: "Koleksiyonu İncele",
        offerBadge: "\u{1F525} Özel Açılış Kampanyası",
        offerTitle: "4 Lüks Parfüm Seç, Sadece 1000 TL!",
        offerSubtitle: 'Online mağazamızın açılışına özel, koleksiyondan dilediğiniz 4 parfümü seçin; <strong>tüm illere ücretsiz kargo</strong> ile kapınıza gelsin.',
        offerP1: "1. parfüm adı...",
        offerP2: "2. parfüm adı...",
        offerP3: "3. parfüm adı...",
        offerP4: "4. parfüm adı...",
        offerAddress: "Teslimat adresinizi detaylı girin (Kargo için)...",
        offerBtn: "Açılış Paketini WhatsApp ile Onayla (1000 TL)",
        searchPlaceholder: "\u{1F50D} Parfüm adını burada arayın...",
        catSultan: "Sultan Parfümleri (Dolum)",
        catKhaleeji: "Arap Parfümleri (Hazır)",
        cardAddress: "Teslimat adresinizi buraya girin...",
        cardBtn: "WhatsApp ile Sipariş Ver",
        footerCopy: "Tüm hakları saklıdır © Sultan Parfüm 2026"
    }
};

function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("site_lang", lang);
    const t = i18n[lang];

    // Sayfa dili ve yönü (Arapça: RTL, Türkçe: LTR)
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = t.pageTitle;

    // Dil butonu
    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) langBtn.textContent = t.langBtn;

    // Hero bölümü
    const heroSlogan = document.querySelector(".hero-slogan");
    const heroDesc = document.querySelector(".hero-description");
    const heroBtn = document.querySelector(".hero-btn");
    if (heroSlogan) heroSlogan.textContent = t.heroSlogan;
    if (heroDesc) heroDesc.textContent = t.heroDesc;
    if (heroBtn) heroBtn.textContent = t.heroBtn;

    // Özel Açılış Kampanyası
    const offerBadge = document.querySelector(".offer-badge");
    const offerTitle = document.querySelector(".offer-title");
    const offerSubtitle = document.querySelector(".offer-subtitle");
    const offerBtn = document.querySelector(".offer-whatsapp-btn");
    if (offerBadge) offerBadge.textContent = t.offerBadge;
    if (offerTitle) offerTitle.textContent = t.offerTitle;
    if (offerSubtitle) offerSubtitle.innerHTML = t.offerSubtitle;
    if (offerBtn) offerBtn.textContent = t.offerBtn;

    const p1 = document.getElementById("offer-p1");
    const p2 = document.getElementById("offer-p2");
    const p3 = document.getElementById("offer-p3");
    const p4 = document.getElementById("offer-p4");
    const offerAddr = document.getElementById("offer-address");
    if (p1) p1.placeholder = t.offerP1;
    if (p2) p2.placeholder = t.offerP2;
    if (p3) p3.placeholder = t.offerP3;
    if (p4) p4.placeholder = t.offerP4;
    if (offerAddr) offerAddr.placeholder = t.offerAddress;

    // Arama çubuğu ve Kategori sekmeleri
    const searchInput = document.getElementById("perfume-search");
    if (searchInput) searchInput.placeholder = t.searchPlaceholder;

    const catTitles = document.querySelectorAll(".cat-banner-card .cat-title");
    if (catTitles[0]) catTitles[0].textContent = t.catSultan;
    if (catTitles[1]) catTitles[1].textContent = t.catKhaleeji;

    // Tüm ürün kartlarını otomatik güncelle
    document.querySelectorAll(".product-card").forEach((card) => {
        const overlay = card.querySelector(".perfume-name-overlay");
        const title = card.querySelector(".product-name");
        const input = card.querySelector(".form-group input");
        const btn = card.querySelector(".whatsapp-btn");

        if (overlay) {
            if (!overlay.dataset.ar) overlay.dataset.ar = overlay.textContent.trim();
            const arName = overlay.dataset.ar;
            overlay.textContent = lang === "tr" ? (perfumeTranslationsTR[arName] || arName) : arName;
        }
        if (title) {
            if (!title.dataset.ar) title.dataset.ar = title.textContent.trim();
            const arTitle = title.dataset.ar;
            const rawName = arTitle.replace(/^عطر\s+/, "");
            title.textContent = lang === "tr" ? (perfumeTranslationsTR[rawName] || rawName) : arTitle;
        }
        if (input) input.placeholder = t.cardAddress;
        if (btn) btn.textContent = t.cardBtn;
    });

    // Footer
    const footerCopy = document.querySelector(".site-footer p");
    if (footerCopy) footerCopy.textContent = t.footerCopy;
}

function toggleLanguage() {
    applyLanguage(currentLang === "ar" ? "tr" : "ar");
}

document.addEventListener("DOMContentLoaded", () => {
    applyLanguage(currentLang);
});

// Tekil parfüm WhatsApp siparişi
function sendOrder(perfumeName, price, inputId) {
    var addressInput = document.getElementById(inputId).value;

    // Ürün adını seçili dile göre çevir
    var rawName = perfumeName.replace(/^عطر\s+/, "").trim();
    var displayName = currentLang === "tr"
        ? (perfumeTranslationsTR[rawName] || rawName)
        : perfumeName;

    if (addressInput.trim() === "") {
        alert(
            currentLang === "ar"
                ? "يرجى إدخال عنوان الاستلام أولاً لتأكيد طلب " + displayName
                : "Lütfen " + displayName + " siparişini onaylamak için önce teslimat adresinizi girin."
        );
        return;
    }

    var phoneNumber = "905342168483";
    var message = "";

    if (currentLang === "ar") {
        message = "مرحباً عطورات السلطان،\n\n";
        message += "أود تأكيد طلب شراء:\n";
        message += "\u{1F4E6} المنتج: *" + displayName + "*\n";
        message += "\u{1F4CD} عنوان الاستلام (للكارجو):\n" + addressInput;
    } else {
        message = "Merhaba Sultan Parfüm,\n\n";
        message += "Siparişimi onaylamak istiyorum:\n";
        message += "\u{1F4E6} Ürün: *" + displayName + "*\n";
        message += "\u{1F4CD} Teslimat Adresi (Kargo):\n" + addressInput;
    }

    var encodedMessage = encodeURIComponent(message);
    var whatsappUrl = "https://wa.me/" + phoneNumber + "?text=" + encodedMessage;
    window.open(whatsappUrl, '_blank');
}

// Kategori değiştirme (Sultan / Körfez)
function switchCategory(category, button) {
    var sultanSec = document.getElementById("section-sultan");
    var khaleejiSec = document.getElementById("section-khaleeji");

    if (!sultanSec || !khaleejiSec) {
        console.error("Bölümler bulunamadı.");
        return;
    }

    var allButtons = document.querySelectorAll(".cat-banner-card");
    for (var i = 0; i < allButtons.length; i++) {
        allButtons[i].classList.remove("active");
    }

    if (button) {
        button.classList.add("active");
    }

    if (category === "sultan") {
        sultanSec.style.display = "block";
        khaleejiSec.style.display = "none";
    } else if (category === "khaleeji") {
        sultanSec.style.display = "none";
        khaleejiSec.style.display = "block";
    }

    var searchInput = document.getElementById("perfume-search");
    if (searchInput) {
        searchInput.value = "";
        filterPerfumes();
    }
}

// Arama ve filtreleme
function filterPerfumes() {
    var input = document.getElementById("perfume-search");
    if (!input) return;
    var filter = input.value.trim().toLowerCase();

    var sultanSec = document.getElementById("section-sultan");
    var khaleejiSec = document.getElementById("section-khaleeji");
    var activeSec = (khaleejiSec && khaleejiSec.style.display === "block") ? khaleejiSec : sultanSec;

    if (!activeSec) return;

    var cards = activeSec.getElementsByClassName("product-card");
    for (var i = 0; i < cards.length; i++) {
        var title = cards[i].querySelector(".product-name");
        if (title) {
            var textValue = title.textContent || title.innerText;
            var arValue = title.dataset.ar || "";
            if (textValue.toLowerCase().indexOf(filter) > -1 || arValue.toLowerCase().indexOf(filter) > -1) {
                cards[i].style.display = "";
            } else {
                cards[i].style.display = "none";
            }
        }
    }
}

// 4'lü açılış paketi WhatsApp siparişi
function sendOfferOrder() {
    var p1 = document.getElementById("offer-p1").value.trim();
    var p2 = document.getElementById("offer-p2").value.trim();
    var p3 = document.getElementById("offer-p3").value.trim();
    var p4 = document.getElementById("offer-p4").value.trim();
    var address = document.getElementById("offer-address").value.trim();

    if (!p1 || !p2 || !p3 || !p4) {
        alert(
            currentLang === "ar"
                ? "يرجى تحديد أسماء العطور الأربعة للاستفادة من باقة العرض!"
                : "Kampanyadan yararlanmak için lütfen 4 parfüm adını da girin!"
        );
        return;
    }

    if (!address) {
        alert(
            currentLang === "ar"
                ? "يرجى إدخال عنوان الاستلام لترتيب الشحن المجاني."
                : "Ücretsiz kargo için lütfen teslimat adresinizi girin."
        );
        return;
    }

    var phoneNumber = "905342168483";
    var message = "";

    if (currentLang === "ar") {
        message = "مرحباً عطورات السلطان،\n\n";
        message += "\u{1F389} أود طلب *عرض الافتتاح الخاص* (4 عطور بـ 1000 TL + شحن مجاني):\n\n";
        message += "1\uFE0F\u20E3 " + p1 + "\n";
        message += "2\uFE0F\u20E3 " + p2 + "\n";
        message += "3\uFE0F\u20E3 " + p3 + "\n";
        message += "4\uFE0F\u20E3 " + p4 + "\n\n";
        message += "\u{1F4B0} المبلغ الإجمالي: *1000 TL*\n";
        message += "\u{1F69A} الكارجو: *مجاناً*\n";
        message += "\u{1F4CD} عنوان الاستلام:\n" + address;
    } else {
        message = "Merhaba Sultan Parfüm,\n\n";
        message += "\u{1F389} *Özel Açılış Paketini* (4 parfüm 1000 TL + ücretsiz kargo) sipariş etmek istiyorum:\n\n";
        message += "1\uFE0F\u20E3 " + p1 + "\n";
        message += "2\uFE0F\u20E3 " + p2 + "\n";
        message += "3\uFE0F\u20E3 " + p3 + "\n";
        message += "4\uFE0F\u20E3 " + p4 + "\n\n";
        message += "\u{1F4B0} Toplam Tutar: *1000 TL*\n";
        message += "\u{1F69A} Kargo: *Ücretsiz*\n";
        message += "\u{1F4CD} Teslimat Adresi:\n" + address;
    }

    var whatsappUrl = "https://wa.me/" + phoneNumber + "?text=" + encodeURIComponent(message);
    window.open(whatsappUrl, '_blank');
}
