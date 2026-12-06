/**
 * CYBER REALM - Kompyuter klubi konfiguratsiyasi va kompyuterlar ro'yxati
 */

const CLUB_CONFIG = {
  name: "CYBER REALM",
  tagline: "Eng so'nggi avlod texnologiyalari va eSports muhiti",
  address: "Toshkent shahri, Chilonzor tumani, Bunyodkor ko'chasi 15-uy",
  landmark: "Mo'ljal: 'Mirzo Ulug'bek' metro bekati yonida",
  workingHours: "24/7 (Dam olish kunlarisiz, tunu-kun)",
  phone: "+998 (71) 200-55-44",
  standardHourlyRate: 15000, // 15 000 so'm
  vipHourlyRate: 25000,     // 25 000 so'm
  bootcampHourlyRate: 35000 // 35 000 so'm
};

// Kompyuterlar ro'yxati (Zal sxemasi uchun)
const COMPUTERS_DATA = [
  // Standart zal (1-qator)
  {
    id: "pc-01",
    number: "PC-01",
    zone: "standard",
    zoneName: "Oddiy zal (Standard)",
    hourlyPrice: 15000,
    cpu: "Intel Core i5-13400F",
    gpu: "NVIDIA RTX 4060 8GB",
    ram: "16GB DDR5 5600MHz",
    monitor: "AOC 240Hz 25\" IPS",
    peripherals: "HyperX Cloud II + Logitech G102"
  },
  {
    id: "pc-02",
    number: "PC-02",
    zone: "standard",
    zoneName: "Oddiy zal (Standard)",
    hourlyPrice: 15000,
    cpu: "Intel Core i5-13400F",
    gpu: "NVIDIA RTX 4060 8GB",
    ram: "16GB DDR5 5600MHz",
    monitor: "AOC 240Hz 25\" IPS",
    peripherals: "HyperX Cloud II + Logitech G102"
  },
  {
    id: "pc-03",
    number: "PC-03",
    zone: "standard",
    zoneName: "Oddiy zal (Standard)",
    hourlyPrice: 15000,
    cpu: "Intel Core i5-13400F",
    gpu: "NVIDIA RTX 4060 8GB",
    ram: "16GB DDR5 5600MHz",
    monitor: "AOC 240Hz 25\" IPS",
    peripherals: "HyperX Cloud II + Logitech G102"
  },
  {
    id: "pc-04",
    number: "PC-04",
    zone: "standard",
    zoneName: "Oddiy zal (Standard)",
    hourlyPrice: 15000,
    cpu: "Intel Core i5-13400F",
    gpu: "NVIDIA RTX 4060 8GB",
    ram: "16GB DDR5 5600MHz",
    monitor: "AOC 240Hz 25\" IPS",
    peripherals: "HyperX Cloud II + Logitech G102"
  },
  {
    id: "pc-05",
    number: "PC-05",
    zone: "standard",
    zoneName: "Oddiy zal (Standard)",
    hourlyPrice: 15000,
    cpu: "Intel Core i5-13400F",
    gpu: "NVIDIA RTX 4060 8GB",
    ram: "16GB DDR5 5600MHz",
    monitor: "AOC 240Hz 25\" IPS",
    peripherals: "HyperX Cloud II + Logitech G102"
  },
  {
    id: "pc-06",
    number: "PC-06",
    zone: "standard",
    zoneName: "Oddiy zal (Standard)",
    hourlyPrice: 15000,
    cpu: "Intel Core i5-13400F",
    gpu: "NVIDIA RTX 4060 8GB",
    ram: "16GB DDR5 5600MHz",
    monitor: "AOC 240Hz 25\" IPS",
    peripherals: "HyperX Cloud II + Logitech G102"
  },

  // Standart zal (2-qator)
  {
    id: "pc-07",
    number: "PC-07",
    zone: "standard",
    zoneName: "Oddiy zal (Standard)",
    hourlyPrice: 15000,
    cpu: "Intel Core i5-13400F",
    gpu: "NVIDIA RTX 4060 Ti 8GB",
    ram: "16GB DDR5 5600MHz",
    monitor: "AOC 240Hz 25\" IPS",
    peripherals: "HyperX Cloud II + Logitech G102"
  },
  {
    id: "pc-08",
    number: "PC-08",
    zone: "standard",
    zoneName: "Oddiy zal (Standard)",
    hourlyPrice: 15000,
    cpu: "Intel Core i5-13400F",
    gpu: "NVIDIA RTX 4060 Ti 8GB",
    ram: "16GB DDR5 5600MHz",
    monitor: "AOC 240Hz 25\" IPS",
    peripherals: "HyperX Cloud II + Logitech G102"
  },
  {
    id: "pc-09",
    number: "PC-09",
    zone: "standard",
    zoneName: "Oddiy zal (Standard)",
    hourlyPrice: 15000,
    cpu: "Intel Core i5-13400F",
    gpu: "NVIDIA RTX 4060 Ti 8GB",
    ram: "16GB DDR5 5600MHz",
    monitor: "AOC 240Hz 25\" IPS",
    peripherals: "HyperX Cloud II + Logitech G102"
  },
  {
    id: "pc-10",
    number: "PC-10",
    zone: "standard",
    zoneName: "Oddiy zal (Standard)",
    hourlyPrice: 15000,
    cpu: "Intel Core i5-13400F",
    gpu: "NVIDIA RTX 4060 Ti 8GB",
    ram: "16GB DDR5 5600MHz",
    monitor: "AOC 240Hz 25\" IPS",
    peripherals: "HyperX Cloud II + Logitech G102"
  },
  {
    id: "pc-11",
    number: "PC-11",
    zone: "standard",
    zoneName: "Oddiy zal (Standard)",
    hourlyPrice: 15000,
    cpu: "Intel Core i5-13400F",
    gpu: "NVIDIA RTX 4060 Ti 8GB",
    ram: "16GB DDR5 5600MHz",
    monitor: "AOC 240Hz 25\" IPS",
    peripherals: "HyperX Cloud II + Logitech G102"
  },
  {
    id: "pc-12",
    number: "PC-12",
    zone: "standard",
    zoneName: "Oddiy zal (Standard)",
    hourlyPrice: 15000,
    cpu: "Intel Core i5-13400F",
    gpu: "NVIDIA RTX 4060 Ti 8GB",
    ram: "16GB DDR5 5600MHz",
    monitor: "AOC 240Hz 25\" IPS",
    peripherals: "HyperX Cloud II + Logitech G102"
  },

  // VIP zal (Premium qulaylik, 2K monitor, DXRacer kreslo)
  {
    id: "vip-01",
    number: "VIP-01",
    zone: "vip",
    zoneName: "VIP Zal (Premium)",
    hourlyPrice: 25000,
    cpu: "Intel Core i7-14700KF",
    gpu: "NVIDIA RTX 4080 Super 16GB",
    ram: "32GB DDR5 6400MHz",
    monitor: "ASUS ROG 280Hz 27\" 2K Fast IPS",
    peripherals: "SteelSeries Arctis Pro + Logitech G Pro X Superlight"
  },
  {
    id: "vip-02",
    number: "VIP-02",
    zone: "vip",
    zoneName: "VIP Zal (Premium)",
    hourlyPrice: 25000,
    cpu: "Intel Core i7-14700KF",
    gpu: "NVIDIA RTX 4080 Super 16GB",
    ram: "32GB DDR5 6400MHz",
    monitor: "ASUS ROG 280Hz 27\" 2K Fast IPS",
    peripherals: "SteelSeries Arctis Pro + Logitech G Pro X Superlight"
  },
  {
    id: "vip-03",
    number: "VIP-03",
    zone: "vip",
    zoneName: "VIP Zal (Premium)",
    hourlyPrice: 25000,
    cpu: "Intel Core i7-14700KF",
    gpu: "NVIDIA RTX 4080 Super 16GB",
    ram: "32GB DDR5 6400MHz",
    monitor: "ASUS ROG 280Hz 27\" 2K Fast IPS",
    peripherals: "SteelSeries Arctis Pro + Logitech G Pro X Superlight"
  },
  {
    id: "vip-04",
    number: "VIP-04",
    zone: "vip",
    zoneName: "VIP Zal (Premium)",
    hourlyPrice: 25000,
    cpu: "Intel Core i7-14700KF",
    gpu: "NVIDIA RTX 4080 Super 16GB",
    ram: "32GB DDR5 6400MHz",
    monitor: "ASUS ROG 280Hz 27\" 2K Fast IPS",
    peripherals: "SteelSeries Arctis Pro + Logitech G Pro X Superlight"
  },
  {
    id: "vip-05",
    number: "VIP-05",
    zone: "vip",
    zoneName: "VIP Zal (Premium)",
    hourlyPrice: 25000,
    cpu: "Intel Core i7-14700KF",
    gpu: "NVIDIA RTX 4080 Super 16GB",
    ram: "32GB DDR5 6400MHz",
    monitor: "ASUS ROG 280Hz 27\" 2K Fast IPS",
    peripherals: "SteelSeries Arctis Pro + Logitech G Pro X Superlight"
  },

  // Bootcamp / Streamer xonasi (Pro Zone)
  {
    id: "pro-01",
    number: "PRO-01",
    zone: "bootcamp",
    zoneName: "Bootcamp / Streamer Xonasi",
    hourlyPrice: 35000,
    cpu: "AMD Ryzen 9 7950X3D",
    gpu: "NVIDIA RTX 4090 24GB",
    ram: "64GB DDR5 6000MHz",
    monitor: "BenQ ZOWIE XL2566K 360Hz",
    peripherals: "Shure SM7B mikrofon + Razer Viper V2 Pro + DXRacer Master"
  },
  {
    id: "pro-02",
    number: "PRO-02",
    zone: "bootcamp",
    zoneName: "Bootcamp / Streamer Xonasi",
    hourlyPrice: 35000,
    cpu: "AMD Ryzen 9 7950X3D",
    gpu: "NVIDIA RTX 4090 24GB",
    ram: "64GB DDR5 6000MHz",
    monitor: "BenQ ZOWIE XL2566K 360Hz",
    peripherals: "Shure SM7B mikrofon + Razer Viper V2 Pro + DXRacer Master"
  }
];
