/**
 * CYBER REALM - Bron Mantiqi va Vaqt Kalkulyatori
 */

/**
 * Raqamni o'zbek so'mida formatlash (masalan 30000 -> "30 000 so'm")
 * @param {number} amount 
 * @returns {string}
 */
function formatCurrency(amount) {
  if (typeof amount !== "number" || isNaN(amount)) return "0 so'm";
  return amount.toLocaleString("uz-UZ").replace(/,/g, " ") + " so'm";
}

/**
 * Vaqt va davomiylik bo'yicha tugash vaqtini hisoblash
 * @param {string} startTime - "17:00" formatida
 * @param {number} durationHours - soat miqdori (masalan 2)
 * @returns {string} - "19:00" yoki "01:00 (ertasi kuni)"
 */
function calculateEndTimeString(startTime, durationHours) {
  if (!startTime) return "--:--";
  const [hours, minutes] = startTime.split(":").map(Number);
  const totalMinutes = (hours * 60) + (minutes || 0) + (durationHours * 60);
  
  const endTotalHours = Math.floor(totalMinutes / 60);
  const endMinutes = totalMinutes % 60;
  
  const formattedHours = String(endTotalHours % 24).padStart(2, "0");
  const formattedMinutes = String(endMinutes).padStart(2, "0");
  
  const nextDay = endTotalHours >= 24 ? " (+1 kun)" : "";
  return `${formattedHours}:${formattedMinutes}${nextDay}`;
}

/**
 * Berilgan sana va vaqt uchun millisekund (Epoch) hisoblash
 * @param {string} dateStr - "YYYY-MM-DD"
 * @param {string} timeStr - "HH:mm"
 * @returns {number}
 */
function getEpochFromDateTime(dateStr, timeStr) {
  const [year, month, day] = dateStr.split("-").map(Number);
  const [hours, minutes] = timeStr.split(":").map(Number);
  const date = new Date(year, month - 1, day, hours, minutes, 0, 0);
  return date.getTime();
}

/**
 * Vaqt to'qnashuvini (Overlap) tekshirish
 * Ikki vaqt oralig'i [StartA, EndA] va [StartB, EndB]
 * To'qnashadi agar: StartA < EndB && EndA > StartB
 */
function isTimeConflicting(startA, endA, startB, endB) {
  return startA < endB && endA > startB;
}

/**
 * Muayyan kompyuter tanlangan vaqt oralig'ida bo'sh yoki band ekanligini tekshirish
 * @param {string} pcId - Kompyuter ID raqami
 * @param {string} targetDate - "YYYY-MM-DD"
 * @param {string} targetStartTime - "HH:mm"
 * @param {number} targetDuration - soat soni
 * @param {string|null} excludeBookingId - tahrirlashda o'zini istisno qilish uchun (ixtiyoriy)
 * @returns {Object} { isAvailable: boolean, conflict: Object|null }
 */
function checkPcAvailability(pcId, targetDate, targetStartTime, targetDuration, excludeBookingId = null) {
  const bookings = getBookings();
  const reqStart = getEpochFromDateTime(targetDate, targetStartTime);
  const reqEnd = reqStart + (targetDuration * 3600 * 1000);

  // Faqat shu kompyuterga tegishli bronlarni ko'ramiz
  const pcBookings = bookings.filter(b => b.pcId === pcId && b.id !== excludeBookingId);

  for (const b of pcBookings) {
    const bStart = getEpochFromDateTime(b.date, b.startTime);
    const bEnd = bStart + (Number(b.duration) * 3600 * 1000);

    if (isTimeConflicting(reqStart, reqEnd, bStart, bEnd)) {
      return {
        isAvailable: false,
        conflict: b
      };
    }
  }

  return {
    isAvailable: true,
    conflict: null
  };
}

/**
 * Barcha kompyuterlarning tanlangan vaqt oralig'idagi umumiy holati
 * @param {string} date 
 * @param {string} startTime 
 * @param {number} duration 
 * @returns {Object} { pcStates: Map, availableCount: number, busyCount: number, total: number }
 */
function getClubFloorStatus(date, startTime, duration) {
  let availableCount = 0;
  let busyCount = 0;
  const pcStatuses = {};

  COMPUTERS_DATA.forEach(pc => {
    const result = checkPcAvailability(pc.id, date, startTime, duration);
    pcStatuses[pc.id] = {
      isAvailable: result.isAvailable,
      conflict: result.conflict
    };

    if (result.isAvailable) {
      availableCount++;
    } else {
      busyCount++;
    }
  });

  return {
    pcStatuses,
    availableCount,
    busyCount,
    total: COMPUTERS_DATA.length
  };
}
