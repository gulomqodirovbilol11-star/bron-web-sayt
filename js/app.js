/**
 * CYBER REALM - Asosiy Dastur Mantiqi (Vanilla JavaScript)
 */

document.addEventListener("DOMContentLoaded", () => {
  // ==========================================
  // 1. DASTUR HOLATI (STATE)
  // ==========================================
  const state = {
    selectedDate: getTodayDateString(0),
    selectedStartTime: "17:00",
    selectedDuration: 2,
    selectedZoneFilter: "all",
    targetPcForBooking: null,
    pendingCancelBookingId: null,
    soundEnabled: true,
    searchQuery: ""
  };

  // Demo bronlarni tekshirish va birinchi marta kurganda yuklash
  initDemoBookingsIfEmpty();

  // ==========================================
  // 2. DOM ELEMENTLARINI TANLASH
  // ==========================================
  // Filter elementlari
  const filterDateInput = document.getElementById("filterDate");
  const filterStartTimeSelect = document.getElementById("filterStartTime");
  const filterDurationSelect = document.getElementById("filterDuration");
  const filterZoneSelect = document.getElementById("filterZone");
  const btnDateToday = document.getElementById("btnDateToday");
  const btnDateTomorrow = document.getElementById("btnDateTomorrow");
  const btnDurationMinus = document.getElementById("btnDurationMinus");
  const btnDurationPlus = document.getElementById("btnDurationPlus");

  // Kalkulyator summary elementlari
  const calcDateDisplay = document.getElementById("calcDateDisplay");
  const calcTimeRangeDisplay = document.getElementById("calcTimeRangeDisplay");
  const calcStandardTotal = document.getElementById("calcStandardTotal");
  const calcVipTotal = document.getElementById("calcVipTotal");
  const calcHoursSpans = document.querySelectorAll(".calcHoursSpan");

  // Zal sxemasi elementlari
  const vipPcsContainer = document.getElementById("vipPcsContainer");
  const standardPcsContainer = document.getElementById("standardPcsContainer");
  const vipZoneWrapper = document.getElementById("vipZoneWrapper");
  const standardZoneWrapper = document.getElementById("standardZoneWrapper");

  // Hero statistika elementlari
  const statTotalPcs = document.getElementById("statTotalPcs");
  const statAvailablePcs = document.getElementById("statAvailablePcs");
  const statBusyPcs = document.getElementById("statBusyPcs");
  const statActiveBookingsCount = document.getElementById("statActiveBookingsCount");
  const headerBookingsCount = document.getElementById("headerBookingsCount");

  // Faol bronlar bo'limi
  const bookingsCardsContainer = document.getElementById("bookingsCardsContainer");
  const bookingSearchInput = document.getElementById("bookingSearchInput");
  const btnResetDemo = document.getElementById("btnResetDemo");
  const btnClearAllBookings = document.getElementById("btnClearAllBookings");

  // Bron qilish modali
  const bookingModalOverlay = document.getElementById("bookingModalOverlay");
  const btnCloseBookingModal = document.getElementById("btnCloseBookingModal");
  const btnCancelBookingModal = document.getElementById("btnCancelBookingModal");
  const bookingForm = document.getElementById("bookingForm");
  const modalPcNumber = document.getElementById("modalPcNumber");
  const modalPcZoneBadge = document.getElementById("modalPcZoneBadge");
  const modalPcRate = document.getElementById("modalPcRate");
  const modalPcSpecs = document.getElementById("modalPcSpecs");
  const modalDateVal = document.getElementById("modalDateVal");
  const modalTimeRangeVal = document.getElementById("modalTimeRangeVal");
  const modalTotalPriceVal = document.getElementById("modalTotalPriceVal");
  const inputCustomerName = document.getElementById("inputCustomerName");
  const inputCustomerPhone = document.getElementById("inputCustomerPhone");
  const inputCustomerNotes = document.getElementById("inputCustomerNotes");
  const nameErrorMsg = document.getElementById("nameErrorMsg");
  const phoneErrorMsg = document.getElementById("phoneErrorMsg");

  // Kvitansiya (Chek) modali
  const receiptModalOverlay = document.getElementById("receiptModalOverlay");
  const btnCloseReceiptModal = document.getElementById("btnCloseReceiptModal");
  const btnReceiptDone = document.getElementById("btnReceiptDone");
  const btnPrintReceipt = document.getElementById("btnPrintReceipt");
  const rcId = document.getElementById("rcId");
  const rcCreatedAt = document.getElementById("rcCreatedAt");
  const rcCustomerName = document.getElementById("rcCustomerName");
  const rcCustomerPhone = document.getElementById("rcCustomerPhone");
  const rcPcNumber = document.getElementById("rcPcNumber");
  const rcPcZone = document.getElementById("rcPcZone");
  const rcPcSpecs = document.getElementById("rcPcSpecs");
  const rcPlayDate = document.getElementById("rcPlayDate");
  const rcPlayTimeRange = document.getElementById("rcPlayTimeRange");
  const rcDuration = document.getElementById("rcDuration");
  const rcHourlyRate = document.getElementById("rcHourlyRate");
  const rcTotalAmount = document.getElementById("rcTotalAmount");
  const rcBarcodeText = document.getElementById("rcBarcodeText");

  // Bekor qilish confirm modali
  const confirmCancelModalOverlay = document.getElementById("confirmCancelModalOverlay");
  const btnDismissCancelConfirm = document.getElementById("btnDismissCancelConfirm");
  const btnExecuteCancelConfirm = document.getElementById("btnExecuteCancelConfirm");
  const confirmCancelDetails = document.getElementById("confirmCancelDetails");

  // Toast konteyneri & Ovoz tugmasi
  const toastContainer = document.getElementById("toastContainer");
  const soundToggleBtn = document.getElementById("soundToggleBtn");
  const soundOnIcon = document.getElementById("soundOnIcon");
  const soundOffIcon = document.getElementById("soundOffIcon");

  // ==========================================
  // 3. OVOZ EFFEKTI (WEB AUDIO API - ZERO DEPENDENCY)
  // ==========================================
  let audioCtx = null;

  function initAudioContext() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
  }

  function playSound(type) {
    if (!state.soundEnabled) return;
    try {
      initAudioContext();
      if (!audioCtx) return;
      if (audioCtx.state === "suspended") {
        audioCtx.resume();
      }

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      const now = audioCtx.currentTime;

      if (type === "click") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(600, now);
        osc.frequency.exponentialRampToValueAtTime(800, now + 0.05);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
        osc.start(now);
        osc.stop(now + 0.05);
      } else if (type === "success") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(523.25, now); // C5
        osc.frequency.setValueAtTime(659.25, now + 0.08); // E5
        osc.frequency.setValueAtTime(783.99, now + 0.16); // G5
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
        osc.start(now);
        osc.stop(now + 0.35);
      } else if (type === "cancel") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(400, now);
        osc.frequency.exponentialRampToValueAtTime(200, now + 0.15);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
        osc.start(now);
        osc.stop(now + 0.15);
      }
    } catch (e) {
      // Audio brauzer tomonidan bloklangan bo'lsa xatoliksiz davom etadi
    }
  }

  // ==========================================
  // 4. TOAST BILDIRISHNOMALARI
  // ==========================================
  function showToast(message, type = "info") {
    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;

    let iconSvg = "";
    if (type === "success") {
      iconSvg = `<svg class="toast-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
    } else if (type === "error") {
      iconSvg = `<svg class="toast-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>`;
    } else {
      iconSvg = `<svg class="toast-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`;
    }

    toast.innerHTML = `${iconSvg}<div class="toast-message">${message}</div>`;
    toastContainer.appendChild(toast);

    // Animatsiya bilan ko'rsatish
    requestAnimationFrame(() => {
      toast.classList.add("toast-show");
    });

    // 4 soniyadan so'ng o'chirish
    setTimeout(() => {
      toast.classList.remove("toast-show");
      setTimeout(() => {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 300);
    }, 3800);
  }

  // ==========================================
  // 5. VAQT FILTERLARINI DASTLABKI SOZLASH
  // ==========================================
  function setupTimeFilters() {
    // Sanani o'rnatish
    const today = getTodayDateString(0);
    filterDateInput.value = today;
    filterDateInput.min = today; // O'tgan sanani tanlab bo'lmaydi
    state.selectedDate = today;

    // 24 soatlik ro'yxatni to'ldirish (00:00 dan 23:00 gacha)
    filterStartTimeSelect.innerHTML = "";
    for (let h = 0; h < 24; h++) {
      const hh = String(h).padStart(2, "0") + ":00";
      const option = document.createElement("option");
      option.value = hh;
      option.textContent = hh;
      filterStartTimeSelect.appendChild(option);
    }

    // Joriy soatga qarab qulay boshlang'ich vaqt tanlash
    const currentHour = new Date().getHours();
    const defaultStartHour = (currentHour + 1) % 24;
    const defaultStartTime = String(defaultStartHour).padStart(2, "0") + ":00";
    
    // Agar mos kelsa joriy soat + 1 yoki 17:00
    filterStartTimeSelect.value = defaultStartTime;
    state.selectedStartTime = defaultStartTime;
    state.selectedDuration = parseInt(filterDurationSelect.value, 10) || 2;
  }

  // ==========================================
  // 6. KALKULYATOR XULOSASINI YANGILASH
  // ==========================================
  function updateCalculatorSummary() {
    const { selectedDate, selectedStartTime, selectedDuration } = state;
    const endTimeStr = calculateEndTimeString(selectedStartTime, selectedDuration);

    // Sana ko'rinishi
    const todayStr = getTodayDateString(0);
    const tomorrowStr = getTodayDateString(1);
    let dateLabel = selectedDate;
    if (selectedDate === todayStr) {
      dateLabel = "Bugun (" + selectedDate + ")";
    } else if (selectedDate === tomorrowStr) {
      dateLabel = "Ertaga (" + selectedDate + ")";
    }

    calcDateDisplay.textContent = dateLabel;
    calcTimeRangeDisplay.textContent = `${selectedStartTime} dan ${endTimeStr} gacha (${selectedDuration} soat)`;

    // Har bir zal uchun narx hisoblash
    const standardSum = CLUB_CONFIG.standardHourlyRate * selectedDuration;
    const vipSum = CLUB_CONFIG.vipHourlyRate * selectedDuration;

    calcStandardTotal.textContent = formatCurrency(standardSum);
    calcVipTotal.textContent = formatCurrency(vipSum);

    calcHoursSpans.forEach(span => {
      span.textContent = selectedDuration;
    });

    // Tezkor sana chip holatlari
    btnDateToday.classList.toggle("active", selectedDate === todayStr);
    btnDateTomorrow.classList.toggle("active", selectedDate === tomorrowStr);
  }

  // ==========================================
  // 7. ZAL SXEMASINI RENDERING QILISH
  // ==========================================
  function renderFloorPlan() {
    const { selectedDate, selectedStartTime, selectedDuration, selectedZoneFilter } = state;

    // Klubdagi barcha kompyuterlarning ayni vaqtdagi holatini olish
    const { pcStatuses, availableCount, busyCount, total } = getClubFloorStatus(
      selectedDate,
      selectedStartTime,
      selectedDuration
    );

    // Hero statistikasini yangilash
    statTotalPcs.textContent = total;
    statAvailablePcs.textContent = availableCount;
    statBusyPcs.textContent = busyCount;

    // Konteynerlarni tozalash
    vipPcsContainer.innerHTML = "";
    standardPcsContainer.innerHTML = "";

    // Zonalar ko'rinishini filter bo'yicha boshqarish
    if (selectedZoneFilter === "standard") {
      vipZoneWrapper.style.display = "none";
      standardZoneWrapper.style.display = "block";
    } else if (selectedZoneFilter === "vip" || selectedZoneFilter === "bootcamp") {
      vipZoneWrapper.style.display = "block";
      standardZoneWrapper.style.display = "none";
    } else {
      vipZoneWrapper.style.display = "block";
      standardZoneWrapper.style.display = "block";
    }

    // Kompyuterlarni aylanish
    COMPUTERS_DATA.forEach(pc => {
      // Filtr tekshiruvi
      if (selectedZoneFilter !== "all") {
        if (selectedZoneFilter === "standard" && pc.zone !== "standard") return;
        if (selectedZoneFilter === "vip" && pc.zone !== "vip") return;
        if (selectedZoneFilter === "bootcamp" && pc.zone !== "bootcamp") return;
      }

      const status = pcStatuses[pc.id];
      const isAvailable = status.isAvailable;
      const conflict = status.conflict;

      // Kompyuter kartochkasi elementi
      const card = document.createElement("div");
      card.className = `pc-card ${isAvailable ? "is-available" : "is-busy"} zone-${pc.zone}`;
      card.setAttribute("data-pc-id", pc.id);

      // Zona badge turi
      let badgeHtml = "";
      if (pc.zone === "standard") {
        badgeHtml = `<span class="pc-type-badge type-badge-standard">Oddiy</span>`;
      } else if (pc.zone === "vip") {
        badgeHtml = `<span class="pc-type-badge type-badge-vip">VIP</span>`;
      } else {
        badgeHtml = `<span class="pc-type-badge type-badge-bootcamp">Bootcamp</span>`;
      }

      // Holat indikatori (Pill)
      let statusPillHtml = "";
      if (isAvailable) {
        statusPillHtml = `
          <div class="pc-status-pill pill-available">
            <span class="status-indicator available"></span>
            <span>Bo'sh • Bron qilish</span>
          </div>
        `;
      } else {
        const busyTime = conflict ? `${conflict.startTime} - ${conflict.endTime}` : "Band";
        statusPillHtml = `
          <div class="pc-status-pill pill-busy" title="Ushbu kompyuter ${busyTime} vaqtda band qilingan">
            <span class="status-indicator busy"></span>
            <span>Band (${busyTime})</span>
          </div>
        `;
      }

      card.innerHTML = `
        <div class="pc-card-header">
          <div class="pc-num-wrap">
            <div class="pc-icon-monitor">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                <line x1="8" y1="21" x2="16" y2="21"></line>
                <line x1="12" y1="17" x2="12" y2="21"></line>
              </svg>
            </div>
            <div>
              <div class="pc-number">${pc.number}</div>
              ${badgeHtml}
            </div>
          </div>
        </div>

        <ul class="pc-specs-list">
          <li title="${pc.gpu}">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2"></rect><rect x="9" y="9" width="6" height="6"></rect><line x1="9" y1="1" x2="9" y2="4"></line><line x1="15" y1="1" x2="15" y2="4"></line><line x1="9" y1="20" x2="9" y2="23"></line><line x1="15" y1="20" x2="15" y2="23"></line></svg>
            <strong>GPU:</strong> ${pc.gpu}
          </li>
          <li title="${pc.cpu}">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 14 14"></polyline></svg>
            <strong>CPU:</strong> ${pc.cpu}
          </li>
          <li title="${pc.monitor}">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="12" y1="17" x2="12" y2="21"></line></svg>
            <strong>Ekran:</strong> ${pc.monitor}
          </li>
          <li title="${pc.peripherals}">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 18v-6a9 9 0 0 1 18 0v6"></path><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"></path></svg>
            <strong>To'plam:</strong> ${pc.peripherals}
          </li>
        </ul>

        <div class="pc-card-footer">
          <div class="pc-hourly-price">
            <span class="price-lbl">1 soat narxi:</span>
            <span class="price-amt">${formatCurrency(pc.hourlyPrice)}</span>
          </div>
          ${statusPillHtml}
        </div>
      `;

      // Bosilgandagi mantiq
      card.addEventListener("click", () => {
        if (!isAvailable) {
          playSound("click");
          const conflictMsg = conflict 
            ? `${pc.number} ayni vaqtda (${conflict.startTime} - ${conflict.endTime}) band qilingan! Iltimos, boshqa vaqt yoki boshqa kompyuterni tanlang.`
            : `${pc.number} ushbu tanlangan vaqt oralig'ida band!`;
          showToast(conflictMsg, "error");
          return;
        }

        // Bo'sh kompyuter: Bron modali ochiladi
        playSound("click");
        openBookingModal(pc);
      });

      // Mos konteynerga qo'shish
      if (pc.zone === "vip" || pc.zone === "bootcamp") {
        vipPcsContainer.appendChild(card);
      } else {
        standardPcsContainer.appendChild(card);
      }
    });
  }

  // ==========================================
  // 8. BRON QILISH MODALINI BOSHQARISH
  // ==========================================
  function openBookingModal(pc) {
    state.targetPcForBooking = pc;
    const { selectedDate, selectedStartTime, selectedDuration } = state;
    const endTimeStr = calculateEndTimeString(selectedStartTime, selectedDuration);
    const totalPrice = pc.hourlyPrice * selectedDuration;

    // Modal ichidagi ma'lumotlarni to'ldirish
    modalPcNumber.textContent = pc.number;
    modalPcZoneBadge.textContent = pc.zoneName;
    modalPcRate.textContent = `${formatCurrency(pc.hourlyPrice)} / soat`;
    modalPcSpecs.textContent = `${pc.cpu} • ${pc.gpu} • ${pc.monitor} • ${pc.ram}`;

    modalDateVal.textContent = selectedDate;
    modalTimeRangeVal.textContent = `${selectedStartTime} dan ${endTimeStr} gacha (${selectedDuration} soat)`;
    modalTotalPriceVal.textContent = formatCurrency(totalPrice);

    // Formani tozalash
    nameErrorMsg.textContent = "";
    phoneErrorMsg.textContent = "";
    inputCustomerName.classList.remove("invalid");
    inputCustomerPhone.classList.remove("invalid");

    // Modalni ochish
    bookingModalOverlay.classList.add("is-active");
    inputCustomerName.focus();
  }

  function closeBookingModal() {
    bookingModalOverlay.classList.remove("is-active");
    state.targetPcForBooking = null;
  }

  // ==========================================
  // 9. TELEFON RAQAM FORMATLASH (MASK)
  // ==========================================
  inputCustomerPhone.addEventListener("input", (e) => {
    let val = e.target.value.replace(/\D/g, "");
    if (!val.startsWith("998")) {
      val = "998" + val;
    }
    val = val.substring(0, 12); // 998 + 9 ta raqam

    let formatted = "+998";
    if (val.length > 3) {
      formatted += " (" + val.substring(3, 5);
    }
    if (val.length >= 5) {
      formatted += ") " + val.substring(5, 8);
    }
    if (val.length >= 8) {
      formatted += "-" + val.substring(8, 10);
    }
    if (val.length >= 10) {
      formatted += "-" + val.substring(10, 12);
    }

    e.target.value = formatted;
  });

  // ==========================================
  // 10. BRON QILISH FORMASI TASDIQLASH (SUBMIT)
  // ==========================================
  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const pc = state.targetPcForBooking;
    if (!pc) return;

    const name = inputCustomerName.value.trim();
    const phone = inputCustomerPhone.value.trim();
    const notes = inputCustomerNotes.value.trim();

    let hasError = false;

    // Ism tekshiruvi
    if (!name || name.length < 3) {
      nameErrorMsg.textContent = "Iltimos, to'liq ism va familiyangizni kiriting (kamida 3 harf)";
      inputCustomerName.classList.add("invalid");
      hasError = true;
    } else {
      nameErrorMsg.textContent = "";
      inputCustomerName.classList.remove("invalid");
    }

    // Telefon tekshiruvi (kamida 9 ta raqam)
    const digitsOnly = phone.replace(/\D/g, "");
    if (digitsOnly.length < 12) {
      phoneErrorMsg.textContent = "Telefon raqami to'liq kiritilmadi (masalan: +998 (90) 123-45-67)";
      inputCustomerPhone.classList.add("invalid");
      hasError = true;
    } else {
      phoneErrorMsg.textContent = "";
      inputCustomerPhone.classList.remove("invalid");
    }

    if (hasError) {
      playSound("cancel");
      return;
    }

    // Ikki marta bron qilinmasligini yana bir bor tekshiramiz (Race condition oldini olish)
    const { selectedDate, selectedStartTime, selectedDuration } = state;
    const availabilityCheck = checkPcAvailability(pc.id, selectedDate, selectedStartTime, selectedDuration);

    if (!availabilityCheck.isAvailable) {
      playSound("cancel");
      showToast("Afsuski, siz tasdiqlashdan avval ushbu kompyuter boshqa mijoz tomonidan band qilindi!", "error");
      closeBookingModal();
      renderFloorPlan();
      return;
    }

    const endTimeStr = calculateEndTimeString(selectedStartTime, selectedDuration);
    const totalPrice = pc.hourlyPrice * selectedDuration;

    // Bron obyektini yaratish
    const newBookingData = {
      pcId: pc.id,
      pcNumber: pc.number,
      zone: pc.zone,
      zoneName: pc.zoneName,
      specs: `${pc.cpu} • ${pc.gpu} • ${pc.monitor}`,
      customerName: name,
      phone: phone,
      notes: notes,
      date: selectedDate,
      startTime: selectedStartTime,
      duration: selectedDuration,
      endTime: endTimeStr,
      hourlyPrice: pc.hourlyPrice,
      totalPrice: totalPrice
    };

    const savedBooking = addBooking(newBookingData);

    // Muvaffaqiyat!
    playSound("success");
    closeBookingModal();
    showToast(`Tabriklaymiz! ${pc.number} muvaffaqiyatli bron qilindi.`, "success");

    // Sxema va bronlar ro'yxatini yangilash
    renderFloorPlan();
    renderBookingsList();

    // Kvitansiyani ochish
    openReceiptModal(savedBooking);

    // Formani tozalash
    bookingForm.reset();
  });

  // ==========================================
  // 11. KVITANSIYA (CHEK) MODALINI KO'RSATISH
  // ==========================================
  function openReceiptModal(booking) {
    rcId.textContent = booking.id;
    
    // Yaratilgan vaqtni chiroyli ko'rsatish
    const createdDate = booking.createdAt ? new Date(booking.createdAt) : new Date();
    rcCreatedAt.textContent = createdDate.toLocaleString("uz-UZ");

    rcCustomerName.textContent = booking.customerName;
    rcCustomerPhone.textContent = booking.phone;
    rcPcNumber.textContent = booking.pcNumber;
    rcPcZone.textContent = booking.zoneName.toUpperCase();
    rcPcSpecs.textContent = booking.specs || "Standart konfiguratsiya";

    rcPlayDate.textContent = booking.date;
    rcPlayTimeRange.textContent = `${booking.startTime} dan ${booking.endTime} gacha`;
    rcDuration.textContent = `${booking.duration} soat`;
    rcHourlyRate.textContent = formatCurrency(booking.hourlyPrice);
    rcTotalAmount.textContent = formatCurrency(booking.totalPrice);
    rcBarcodeText.textContent = booking.id;

    receiptModalOverlay.classList.add("is-active");
  }

  function closeReceiptModal() {
    receiptModalOverlay.classList.remove("is-active");
  }

  // ==========================================
  // 12. FAOL BRONLAR RO'YXATINI RENDERING QILISH
  // ==========================================
  function renderBookingsList() {
    const bookings = getBookings();
    
    // Navbar va stats badge yangilash
    headerBookingsCount.textContent = bookings.length;
    statActiveBookingsCount.textContent = bookings.length;

    // Qidiruv bo'yicha filter
    let filtered = bookings;
    if (state.searchQuery.trim() !== "") {
      const q = state.searchQuery.toLowerCase();
      filtered = bookings.filter(b => 
        (b.customerName && b.customerName.toLowerCase().includes(q)) ||
        (b.phone && b.phone.includes(q)) ||
        (b.pcNumber && b.pcNumber.toLowerCase().includes(q)) ||
        (b.id && b.id.toLowerCase().includes(q))
      );
    }

    bookingsCardsContainer.innerHTML = "";

    if (filtered.length === 0) {
      bookingsCardsContainer.innerHTML = `
        <div class="empty-bookings-box">
          <div class="empty-icon-wrap">
            <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
          </div>
          <h4 class="empty-title">Hozircha hech qanday bron mavjud emas</h4>
          <p class="empty-desc">
            ${state.searchQuery ? "Qidiruv bo'yicha hech narsa topilmadi." : "Yuqoridagi zal sxemasidan bo'sh kompyuterni tanlang va o'z joyingizni bron qiling."}
          </p>
          <a href="#zal-sxemasi" class="btn btn-primary btn-sm">Zal sxemasiga o'tish</a>
        </div>
      `;
      return;
    }

    // Eng yangi bronlarni yuqorida ko'rsatish
    const sorted = [...filtered].reverse();

    sorted.forEach(b => {
      const card = document.createElement("div");
      card.className = `booking-item-card ${b.zone === "vip" || b.zone === "bootcamp" ? "is-vip" : ""}`;

      card.innerHTML = `
        <div>
          <div class="bk-head">
            <div>
              <div class="bk-pc-num">${b.pcNumber}</div>
              <div class="bk-zone-name">${b.zoneName}</div>
            </div>
            <div class="bk-id-badge">${b.id}</div>
          </div>

          <div class="bk-body-grid" style="margin-top: 14px;">
            <div class="bk-info-row">
              <span class="bk-lbl">Mijoz:</span>
              <span class="bk-val">${b.customerName}</span>
            </div>
            <div class="bk-info-row">
              <span class="bk-lbl">Telefon:</span>
              <span class="bk-val">${b.phone}</span>
            </div>
            <div class="bk-info-row">
              <span class="bk-lbl">Sana:</span>
              <span class="bk-val text-accent">${b.date}</span>
            </div>
            <div class="bk-info-row">
              <span class="bk-lbl">Vaqt:</span>
              <span class="bk-val">${b.startTime} - ${b.endTime} (${b.duration}s)</span>
            </div>
            ${b.notes ? `
            <div class="bk-info-row">
              <span class="bk-lbl">Izoh:</span>
              <span class="bk-val" style="font-size: 0.8rem; color: var(--text-muted);">${b.notes}</span>
            </div>` : ""}
          </div>
        </div>

        <div class="bk-footer-actions">
          <div>
            <div style="font-size: 0.7rem; color: var(--text-dim); text-transform: uppercase;">Jami to'lov:</div>
            <div class="bk-total-sum">${formatCurrency(b.totalPrice)}</div>
          </div>

          <div class="bk-action-buttons">
            <button class="btn btn-outline btn-sm btn-view-receipt" data-id="${b.id}" title="Kvitansiyani ko'rish">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
              </svg>
              <span>Chek</span>
            </button>
            <button class="btn btn-danger-outline btn-sm btn-cancel-booking" data-id="${b.id}" title="Bronni bekor qilish">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
              </svg>
              <span>Bekor qilish</span>
            </button>
          </div>
        </div>
      `;

      // Kvitansiya tugmasi
      const btnView = card.querySelector(".btn-view-receipt");
      btnView.addEventListener("click", () => {
        playSound("click");
        openReceiptModal(b);
      });

      // Bekor qilish tugmasi
      const btnCancel = card.querySelector(".btn-cancel-booking");
      btnCancel.addEventListener("click", () => {
        playSound("click");
        openCancelConfirmModal(b);
      });

      bookingsCardsContainer.appendChild(card);
    });
  }

  // ==========================================
  // 13. BEKOR QILISH TASDIQLASH MODALI
  // ==========================================
  function openCancelConfirmModal(booking) {
    state.pendingCancelBookingId = booking.id;
    confirmCancelDetails.innerHTML = `
      <strong>${booking.pcNumber}</strong> kompyuteri uchun 
      <strong>${booking.date} (${booking.startTime} - ${booking.endTime})</strong> 
      vaqtdagi <strong>${booking.customerName}</strong> nomiga olingan bron bekor qilinadi.
    `;
    confirmCancelModalOverlay.classList.add("is-active");
  }

  function closeCancelConfirmModal() {
    confirmCancelModalOverlay.classList.remove("is-active");
    state.pendingCancelBookingId = null;
  }

  btnDismissCancelConfirm.addEventListener("click", closeCancelConfirmModal);

  btnExecuteCancelConfirm.addEventListener("click", () => {
    if (!state.pendingCancelBookingId) return;

    const success = cancelBooking(state.pendingCancelBookingId);
    closeCancelConfirmModal();

    if (success) {
      playSound("cancel");
      showToast("Bron muvaffaqiyatli bekor qilindi. Kompyuter zudlik bilan bo'shatildi.", "info");
      renderFloorPlan();
      renderBookingsList();
    } else {
      showToast("Bronni o'chirishda xatolik yuz berdi.", "error");
    }
  });

  // ==========================================
  // 14. FILTER VA INPUT HODISALARI (EVENTS)
  // ==========================================
  // Sana o'zgarganda
  filterDateInput.addEventListener("change", (e) => {
    state.selectedDate = e.target.value;
    playSound("click");
    updateCalculatorSummary();
    renderFloorPlan();
  });

  // "Bugun" tugmasi
  btnDateToday.addEventListener("click", () => {
    const today = getTodayDateString(0);
    state.selectedDate = today;
    filterDateInput.value = today;
    playSound("click");
    updateCalculatorSummary();
    renderFloorPlan();
  });

  // "Ertaga" tugmasi
  btnDateTomorrow.addEventListener("click", () => {
    const tomorrow = getTodayDateString(1);
    state.selectedDate = tomorrow;
    filterDateInput.value = tomorrow;
    playSound("click");
    updateCalculatorSummary();
    renderFloorPlan();
  });

  // Boshlanish soati o'zgarganda
  filterStartTimeSelect.addEventListener("change", (e) => {
    state.selectedStartTime = e.target.value;
    playSound("click");
    updateCalculatorSummary();
    renderFloorPlan();
  });

  // Davomiylik o'zgarganda
  filterDurationSelect.addEventListener("change", (e) => {
    state.selectedDuration = parseInt(e.target.value, 10);
    playSound("click");
    updateCalculatorSummary();
    renderFloorPlan();
  });

  // Davomiylik [-] tugmasi
  btnDurationMinus.addEventListener("click", () => {
    const current = parseInt(filterDurationSelect.value, 10);
    if (current > 1) {
      const next = current === 8 ? 5 : current - 1;
      filterDurationSelect.value = next;
      state.selectedDuration = next;
      playSound("click");
      updateCalculatorSummary();
      renderFloorPlan();
    }
  });

  // Davomiylik [+] tugmasi
  btnDurationPlus.addEventListener("click", () => {
    const current = parseInt(filterDurationSelect.value, 10);
    if (current < 8) {
      const next = current >= 5 ? 8 : current + 1;
      filterDurationSelect.value = next;
      state.selectedDuration = next;
      playSound("click");
      updateCalculatorSummary();
      renderFloorPlan();
    }
  });

  // Zona filtri o'zgarganda
  filterZoneSelect.addEventListener("change", (e) => {
    state.selectedZoneFilter = e.target.value;
    playSound("click");
    renderFloorPlan();
  });

  // Qidiruv inputi
  bookingSearchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderBookingsList();
  });

  // Demo ma'lumotlarni qayta tiklash
  btnResetDemo.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY);
    initDemoBookingsIfEmpty();
    playSound("success");
    showToast("Demo ko'rgazmali bronlar qayta tiklandi!", "success");
    renderFloorPlan();
    renderBookingsList();
  });

  // Barcha bronlarni tozalash
  btnClearAllBookings.addEventListener("click", () => {
    if (confirm("Haqiqatan ham barcha saqlangan bronlarni o'chirmoqchimisiz?")) {
      saveBookings([]);
      playSound("cancel");
      showToast("Barcha bronlar tozalandi.", "info");
      renderFloorPlan();
      renderBookingsList();
    }
  });

  // Ovozni yoqish/o'chirish
  soundToggleBtn.addEventListener("click", () => {
    state.soundEnabled = !state.soundEnabled;
    soundOnIcon.classList.toggle("hidden", !state.soundEnabled);
    soundOffIcon.classList.toggle("hidden", state.soundEnabled);
    if (state.soundEnabled) {
      playSound("click");
      showToast("Ovoz effektlari yoqildi", "info");
    } else {
      showToast("Ovoz effektlari o'chirildi", "info");
    }
  });

  // Modallarni yopish tugmalari
  btnCloseBookingModal.addEventListener("click", closeBookingModal);
  btnCancelBookingModal.addEventListener("click", closeBookingModal);
  btnCloseReceiptModal.addEventListener("click", closeReceiptModal);
  btnReceiptDone.addEventListener("click", closeReceiptModal);

  // Chop etish (Print) tugmasi
  btnPrintReceipt.addEventListener("click", () => {
    playSound("click");
    window.print();
  });

  // Overlay tashqarisiga bosilganda yopish
  window.addEventListener("click", (e) => {
    if (e.target === bookingModalOverlay) closeBookingModal();
    if (e.target === receiptModalOverlay) closeReceiptModal();
    if (e.target === confirmCancelModalOverlay) closeCancelConfirmModal();
  });

  // Escape tugmasi bosilganda modallarni yopish
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeBookingModal();
      closeReceiptModal();
      closeCancelConfirmModal();
    }
  });

  // ==========================================
  // 15. ISHGA TUSHIRISH (INITIALIZE)
  // ==========================================
  setupTimeFilters();
  updateCalculatorSummary();
  renderFloorPlan();
  renderBookingsList();
});
