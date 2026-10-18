function sendOrder(perfumeName, price, inputId) {
    // جلب العنوان المدخل
    var addressInput = document.getElementById(inputId).value;

    // التحقق من إدخال العنوان
    if (addressInput.trim() === "") {
        alert("يرجى إدخال عنوان الاستلام أولاً لتأكيد طلب " + perfumeName);
        return;
    }

    // *** ضع رقم واتساب الخاص بك هنا (رمز الدولة ثم الرقم بدون أصفار) ***
    var phoneNumber = "905342168483";

    // تجهيز نص الرسالة متضمناً السعر والعنوان
    var message = "مرحباً عطورات السلطان،\n\n";
    message += "أود تأكيد طلب شراء:\n";
    message += "📦 المنتج: *" + perfumeName + "*\n";
    // message += "💰 السعر: *" + price + "*\n\n";
    message += "📍 عنوان الاستلام (للكارجو):\n" + addressInput;

    // تحويل النص ليتناسب مع روابط الويب
    var encodedMessage = encodeURIComponent(message);

    // فتح رابط الواتساب المباشر
    var whatsappUrl = "https://wa.me/" + phoneNumber + "?text=" + encodedMessage;
    window.open(whatsappUrl, '_blank');
}

// دالة البحث وتصفية العطور فورياً
function filterPerfumes() {
    var input = document.getElementById("perfume-search");
    var filter = input.value.trim().toLowerCase();
    var cards = document.getElementsByClassName("product-card");

    for (var i = 0; i < cards.length; i++) {
        // البحث في عنوان العطر (h3)
        var title = cards[i].querySelector(".product-name");
        if (title) {
            var textValue = title.textContent || title.innerText;
            // فحص وجود الكلمة (مطابقة جزئية)
            if (textValue.toLowerCase().indexOf(filter) > -1) {
                cards[i].style.display = ""; // إظهار البطاقة
            } else {
                cards[i].style.display = "none"; // إخفاء البطاقة
            }
        }
    }
}

// دالة إرسال طلب باقة الافتتاح (4 عطور بـ 1000 TL)
function sendOfferOrder() {
    var p1 = document.getElementById("offer-p1").value.trim();
    var p2 = document.getElementById("offer-p2").value.trim();
    var p3 = document.getElementById("offer-p3").value.trim();
    var p4 = document.getElementById("offer-p4").value.trim();
    var address = document.getElementById("offer-address").value.trim();

    // التحقق من إدخال جميع العطور
    if (!p1 || !p2 || !p3 || !p4) {
        alert("يرجى تحديد أسماء العطور الأربعة للاستفادة من باقة العرض!");
        return;
    }

    // التحقق من العنوان
    if (!address) {
        alert("يرجى إدخال عنوان الاستلام لترتيب الشحن المجاني.");
        return;
    }

    var phoneNumber = "905342168483";

    var message = "مرحباً عطورات السلطان،\n\n";
    message += "🎉 أود طلب *عرض الافتتاح الخاص* (4 عطور بـ 1000 TL + شحن مجاني):\n\n";
    message += "1️⃣ " + p1 + "\n";
    message += "2️⃣ " + p2 + "\n";
    message += "3️⃣ " + p3 + "\n";
    message += "4️⃣ " + p4 + "\n\n";
    message += "💰 المبلغ الإجمالي: *1000 TL*\n";
    message += "🚚 الكارجو: *مجاناً*\n";
    message += "📍 عنوان الاستلام:\n" + address;

    var whatsappUrl = "https://wa.me/" + phoneNumber + "?text=" + encodeURIComponent(message);
    window.open(whatsappUrl, '_blank');
}