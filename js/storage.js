/**
 * CYBER REALM - LocalStorage Boshqaruv Moduli
 * Ma'lumotlar bazasi vazifasini to'liq brauzerning localStorage xotirasi bajaradi.
 */

const STORAGE_KEY = "cyber_realm_bookings_v1";

/**
 * Bugungi sanani 'YYYY-MM-DD' formatida qaytarish
 */
function getTodayDateString(offsetDays = 0) {
  const d = new Date();
  if (offsetDays !== 0) {
    d.setDate(d.getDate() + offsetDays);
  }
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * Barcha bronlarni localStorage'dan olish
 * @returns {Array} Bronlar ro'yxati
 */
function getBookings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("LocalStorage ma'lumotlarini o'qishda xatolik:", error);
    return [];
  }
}

/**
 * Barcha bronlarni localStorage'ga saqlash
 * @param {Array} bookings 
 */
function saveBookings(bookings) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    // Boshqa oynalar va tablar uchun ham 'storage' hodisasi ishlaydi
  } catch (error) {
    console.error("LocalStorage ma'lumotlarini saqlashda xatolik:", error);
  }
}

/**
 * Yangi bron qo'shish
 * @param {Object} bookingData 
 * @returns {Object} Yaratilgan bron obyekti
 */
function addBooking(bookingData) {
  const bookings = getBookings();
  
  const newBooking = {
    id: "CR-" + Date.now().toString(36).toUpperCase() + "-" + Math.floor(1000 + Math.random() * 9000),
    createdAt: new Date().toISOString(),
    ...bookingData
  };

  bookings.push(newBooking);
  saveBookings(bookings);
  return newBooking;
}

/**
 * ID bo'yicha bronni bekor qilish (o'chirish)
 * @param {string} bookingId 
 * @returns {boolean} Muvaffaqiyatli o'chirilganligi
 */
function cancelBooking(bookingId) {
  const bookings = getBookings();
  const filtered = bookings.filter(b => b.id !== bookingId);
  if (filtered.length !== bookings.length) {
    saveBookings(filtered);
    return true;
  }
  return false;
}

/**
 * ID bo'yicha bron ma'lumotini topish
 * @param {string} bookingId 
 * @returns {Object|null}
 */
function getBookingById(bookingId) {
  const bookings = getBookings();
  return bookings.find(b => b.id === bookingId) || null;
}

/**
 * Tizim birinchi marta ishga tushganda ko'rgazmali demo bronlarni yaratish
 * Shunda foydalanuvchi band va bo'sh ranglarni darhol ko'radi
 */
function initDemoBookingsIfEmpty() {
  const existing = getBookings();
  if (existing.length === 0) {
    const today = getTodayDateString(0);
    const tomorrow = getTodayDateString(1);

    const demoData = [
      {
        id: "CR-DEMO-01",
        pcId: "pc-03",
        pcNumber: "PC-03",
        zone: "standard",
        zoneName: "Oddiy zal (Standard)",
        customerName: "Jasur Rahimov",
        phone: "+998 90 123 45 67",
        date: today,
        startTime: "16:00",
        duration: 3,
        endTime: "19:00",
        hourlyPrice: 15000,
        totalPrice: 45000,
        notes: "Dota 2 turniriga tayyorgarlik",
        createdAt: new Date().toISOString()
      },
      {
        id: "CR-DEMO-02",
        pcId: "vip-02",
        pcNumber: "VIP-02",
        zone: "vip",
        zoneName: "VIP Zal (Premium)",
        customerName: "Sardor Aliyev",
        phone: "+998 97 765 43 21",
        date: today,
        startTime: "18:00",
        duration: 2,
        endTime: "20:00",
        hourlyPrice: 25000,
        totalPrice: 50000,
        notes: "CS2 match",
        createdAt: new Date().toISOString()
      },
      {
        id: "CR-DEMO-03",
        pcId: "pro-01",
        pcNumber: "PRO-01",
        zone: "bootcamp",
        zoneName: "Bootcamp / Streamer Xonasi",
        customerName: "Bekzod Umarov",
        phone: "+998 99 999 88 77",
        date: tomorrow,
        startTime: "14:00",
        duration: 4,
        endTime: "18:00",
        hourlyPrice: 35000,
        totalPrice: 140000,
        notes: "Twitch jonli efir",
        createdAt: new Date().toISOString()
      }
    ];

    saveBookings(demoData);
  }
}
