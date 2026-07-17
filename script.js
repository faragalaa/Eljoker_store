let currentGame = "";

// دالة تفاعلية لتحديث باقات الألعاب وعرض القسم للعميل
function selectGame(gameName, packages) {
    currentGame = gameName;
    
    const orderSection = document.getElementById('order-section');
    orderSection.classList.remove('hidden');
    document.getElementById('selected-game-title').innerText = "طلب شحن لـ " + gameName;
    
    const selectElement = document.getElementById('package-select');
    selectElement.innerHTML = "";
    
    packages.forEach(pkg => {
        let option = document.createElement('option');
        option.value = pkg;
        option.innerText = pkg;
        selectElement.appendChild(option);
    });

    // نزول سلس لمكان إدخال الـ ID
    orderSection.scrollIntoView({ behavior: 'smooth' });
}

// دالة تجهيز وإرسال الرسالة إلى الواتساب الخاص بك
function sendToWhatsApp() {
    const playerID = document.getElementById('player-id').value;
    const selectedPackage = document.getElementById('package-select').value;
    
    if (!playerID || playerID.trim() === "") {
        alert("من فضلك اكتب مُعرف اللاعب (Player ID) الخاص بك أولاً لتجهيز الطلب!");
        return;
    }

    // 🔴 هام جداً: استبدل هذا الرقم الافتراضي برقم الواتساب الخاص بك الحقيقي كالتالي:
    // ابدأ بكود مصر (2) يليه رقمك كاملاً بدون فواصل أو علامات زائد (+)
    // مثلاً لو رقمك 01234567890، اكتبه هكذا: 201234567890
    const myPhoneNumber = "201234567890"; 

    // تنسيق شكل رسالة الواتساب الاحترافية التي ستصلك
    const message = `مرحباً Eljoker Store 🃏\n` +
                    `لقد قمت بعمل طلب جديد من الموقع:\n\n` + 
                    `🎮 اللعبة: ${currentGame}\n` +
                    `🆔 الـ ID لللاعب: ${playerID}\n` +
                    `📦 العرض والسعر: ${selectedPackage}\n\n` +
                    `يرجى تزويدي بأرقام التحويل (فودافون كاش أو إنستا باي) لتأكيد المعاملة وإرسال الشحنة!`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${myPhoneNumber}?text=${encodedMessage}`;
    
    // فتح الواتساب تلقائياً في صفحة محادثتك
    window.open(whatsappURL, '_blank');
}