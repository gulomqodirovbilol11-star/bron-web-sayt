# CYBER REALM - Kompyuter Klubi Onlayn Bron Tizimi

Ushbu loyiha zamonaviy kompyuter klublari (gaming lounge / eSports arena) uchun yaratilgan to'liq funksional onlayn joy bron qilish veb-ilovasi hisoblanadi.

Loyiha frontend veb-dasturlash bo'yicha namunaviy o'quv loyihasi sifatida **hech qanday tashqi kutubxona va freymvorklarsiz**, faqat **HTML5, zamonaviy CSS3 va toza Vanilla JavaScript (ES6+)** texnologiyalarida yaratilgan. Ma'lumotlar bazasi sifatida brauzerning **localStorage** imkoniyatidan to'liq foydalaniladi.

---

## 🚀 Asosiy Imkoniyatlar va Funksiyalar

1. **Bosh Sahifa UI (Hero & Header)**:
   - Klub nomi: **CYBER REALM GAMING LOUNGE**
   - Manzil: *Toshkent shahri, Chilonzor tumani, Bunyodkor ko'chasi 15-uy (Mirzo Ulug'bek metrosi)*
   - Ish tartibi: *24/7 (Dam olish kunlarisiz, tunu-kun)*
   - Narxlar: Standart zal — **15 000 so'm / soat**, VIP Lounge — **25 000 so'm / soat**, Bootcamp Pro — **35 000 so'm / soat**
   - Jonli statistika: Jami kompyuterlar, bo'sh joylar va band kompyuterlar soni real vaqtda yangilanib turadi.

2. **Vizual Zal Sxemasi (Interactive Floor Plan)**:
   - CSS Grid va Flexbox yordamida chizilgan haqiqiy klub xaritasi:
     - **VIP Lounge & Bootcamp zonasi** (RTX 4080/4090, 280Hz 2K/360Hz, DXRacer kreslolari)
     - **Asosiy Arena / Oddiy zal** (RTX 4060, 240Hz IPS, HyperX quloqchinlari)
   - Har bir kompyuter kartochkasida raqami (masalan: `PC-05`, `VIP-02`), zonasi, to'liq texnik xarakteristikalari (CPU, GPU, Ekran, Periferiya), soatlik narxi va dinamik holati ko'rsatiladi.

3. **Vaqt Tanlash va Jonli Kalkulyator (Live Calculation)**:
   - Foydalanuvchi kunni (*Bugun*, *Ertaga* yoki kalendardan sanani), boshlanish soatini (24 soatlik formatda) va o'yin davomiyligini (1 soatdan 8 soatgacha) tanlaydi.
   - Tanlangan vaqt oralig'i (masalan: `17:00 dan 19:00 gacha (2 soat)`) va umumiy summa avtomatik hisoblanadi (masalan: *2 soat × 15 000 = 30 000 so'm*).

4. **Holat (Status) Nazorati & To'qnashuvlarni Bloklash (Conflict Detection)**:
   - Tanlangan vaqt oralig'ida:
     - **Bo'sh kompyuterlar** — Yashil rangda (`Bo'sh • Bron qilish`), bosganda bron formasi ochiladi.
     - **Band kompyuterlar** — Qizil rangda (`Band (16:00 - 19:00)`), bloklangan, qayta bron qilib bo'lmaydi.
   - Matematik vaqt oralig'i to'qnashuvi algoritmi: `reqStart < existingEnd && reqEnd > existingStart`. Bir xil kompyuterni bir vaqtning o'zida ikki marta bron qilish imkonsiz!

5. **Bron Qilish Shakli (Booking Modal & Form)**:
   - Tanlangan kompyuter haqida to'liq hisob-kitob.
   - Foydalanuvchi ismi va O'zbekiston telefon raqamlari uchun qulay maska (`+998 (90) 123-45-67`).
   - Xatoliklar nazorati (validatsiya).

6. **Kvitansiya / Chek (Receipt Modal)**:
   - Bron tasdiqlangach, chiroyli kvitansiya generatsiya qilinadi:
     - Kvitansiya ID raqami
     - Mijoz ma'lumotlari
     - Kompyuter raqami va zonasi
     - Sana va vaqt oralig'i
     - Jami summa
     - Shtrix-kod va klub ma'lumotlari
   - **Kvitansiyani chop etish (Print)** imkoniyati: `@media print` orqali to'g'ridan-to'g'ri qog'ozga yoki PDF qilib saqlash mumkin.

7. **Faol Bronlarni Boshqarish va Bekor Qilish**:
   - Barcha saqlangan bronlar "Faol bronlar" ro'yxatida ko'rinadi.
   - Ism, telefon yoki kompyuter raqami bo'yicha tezkor qidiruv.
   - **Bronni bekor qilish**: Bitta bosishda bron o'chiriladi, zal sxemasida kompyuter darhol qayta bo'shaydi (yashil rangga kiradi).

8. **LocalStorage Ma'lumotlar Bazasi**:
   - Ma'lumotlar brauzer xotirasida (`localStorage`) saqlanadi.
   - Sahifa qayta yuklanganda (F5) barcha bronlar to'liq saqlanib qoladi.
   - Tizim birinchi ochilganda ko'rgazmali demo bronlar avtomatik yuklanadi.
   - Demo ma'lumotlarni qayta tiklash va barcha ma'lumotlarni tozalash tugmalari mavjud.

9. **Responsive & Cyberpunk UI/UX**:
   - Mobil telefonlar, planshetlar va noutbuklar uchun to'liq moslashuvchan.
   - Qora va neon aksentli zamonaviy kiberklub dizayni.
   - Web Audio API orqali sintez qilingan tovush effektlari (klik, muvaffaqiyat, bekor qilish) va ovoz tugmasi.

---

## 📁 Loyiha Tuzilishi

```
Bron Web-Sayt/
├── index.html          # Asosiy sahifa (Bosh sahifa, filterlar, zal sxemasi, modallar, kvitansiya)
├── css/
│   └── style.css       # Zamonaviy neon dizayn, layout, modallar va print uslublari
├── js/
│   ├── config.js       # Klub konfiguratsiyasi va barcha kompyuterlar ro'yxati (specs, narxlar)
│   ├── storage.js      # LocalStorage ma'lumotlar bazasi boshqaruvi
│   ├── booking.js      # Vaqt hisob-kitoblari, narx kalkulyatori va to'qnashuv algoritmi
│   └── app.js          # Asosiy DOM boshqaruvi, hodisalar (events), modallar va bildirishnomalar
└── README.md           # Loyiha qo'llanmasi
```

---

## 💻 Loyihani Ishga Tushirish

Loyiha sof HTML, CSS va JavaScript'da yozilgani sababli, hech qanday `npm install` yoki paketlar o'rnatish talab qilinmaydi.

1. `index.html` faylini istalgan brauzerda (Google Chrome, Microsoft Edge, Mozilla Firefox, Safari) oching (sichqoncha bilan ikki marta bosish orqali).
2. Yoki VS Code dasturida **Live Server** kengaytmasi orqali ishga tushirishingiz mumkin.
