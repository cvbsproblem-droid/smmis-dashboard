export interface RealEstateProject {
  id: string;
  name: string;
  developer: 'Shalimar Group' | 'Eldeco Group' | 'Omaxe' | 'Rishita Developers' | 'DLF';
  microMarket: 'Vibhuti Khand' | 'Gomti Nagar Extension' | 'Shaheed Path' | 'Sushant Golf City' | 'Hazratganj';
  configuration: '2 BHK' | '3 BHK' | '4 BHK';
  bsp: number; // Base Selling Price per sq ft
  plc: number; // Preferential Location Charges per sq ft
  carpetAreaSqFt: number;
  superBuiltupAreaSqFt: number;
  loadingFactor: number; // calculated: (superBuiltupArea - carpetArea) / carpetArea
  css: number; // Construction Stage Score (0 to 10)
  previousBsp: number; // Baseline price for the ±8% anomaly checks
  priceMomentum: number; // Digital pricing momentum score
  lastScrapedAt: string;
}

export interface AnomalyLog {
  id: string;
  projectName: string;
  developer: string;
  attemptedPrice: number;
  baselinePrice: number;
  variance: number;
  timestamp: string;
  reason: string;
}

// Relational database mock array representing 47 Lucknow development items
export const baselineProjects: RealEstateProject[] = [
  // Gomti Nagar Extension (10 projects)
  {
    id: "gne-01",
    name: "Shalimar One World Belvedere",
    developer: "Shalimar Group",
    microMarket: "Gomti Nagar Extension",
    configuration: "3 BHK",
    bsp: 7800,
    plc: 450,
    carpetAreaSqFt: 1450,
    superBuiltupAreaSqFt: 1950,
    loadingFactor: 0.34,
    css: 7,
    previousBsp: 7750,
    priceMomentum: 4.8,
    lastScrapedAt: "2026-06-02T12:00:00Z"
  },
  {
    id: "gne-02",
    name: "Shalimar One World Vista",
    developer: "Shalimar Group",
    microMarket: "Gomti Nagar Extension",
    configuration: "2 BHK",
    bsp: 7400,
    plc: 300,
    carpetAreaSqFt: 1100,
    superBuiltupAreaSqFt: 1480,
    loadingFactor: 0.35,
    css: 8,
    previousBsp: 7350,
    priceMomentum: 5.2,
    lastScrapedAt: "2026-06-02T12:00:00Z"
  },
  {
    id: "gne-03",
    name: "Eldeco Imperia Phase 2",
    developer: "Eldeco Group",
    microMarket: "Gomti Nagar Extension",
    configuration: "3 BHK",
    bsp: 6200,
    plc: 250,
    carpetAreaSqFt: 1250,
    superBuiltupAreaSqFt: 1720,
    loadingFactor: 0.38,
    css: 6,
    previousBsp: 6150,
    priceMomentum: 3.5,
    lastScrapedAt: "2026-06-02T12:00:00Z"
  },
  {
    id: "gne-04",
    name: "Eldeco Twin Towers",
    developer: "Eldeco Group",
    microMarket: "Gomti Nagar Extension",
    configuration: "4 BHK",
    bsp: 7100,
    plc: 500,
    carpetAreaSqFt: 2100,
    superBuiltupAreaSqFt: 2950,
    loadingFactor: 0.40,
    css: 5,
    previousBsp: 7000,
    priceMomentum: 4.1,
    lastScrapedAt: "2026-06-02T12:00:00Z"
  },
  {
    id: "gne-05",
    name: "Omaxe Grand Wood",
    developer: "Omaxe",
    microMarket: "Gomti Nagar Extension",
    configuration: "3 BHK",
    bsp: 6500,
    plc: 350,
    carpetAreaSqFt: 1300,
    superBuiltupAreaSqFt: 1820,
    loadingFactor: 0.40,
    css: 9,
    previousBsp: 6500,
    priceMomentum: 6.5,
    lastScrapedAt: "2026-06-02T12:00:00Z"
  },
  {
    id: "gne-06",
    name: "Omaxe Waters Edge",
    developer: "Omaxe",
    microMarket: "Gomti Nagar Extension",
    configuration: "4 BHK",
    bsp: 6900,
    plc: 400,
    carpetAreaSqFt: 1950,
    superBuiltupAreaSqFt: 2730,
    loadingFactor: 0.40,
    css: 4,
    previousBsp: 6850,
    priceMomentum: 2.1,
    lastScrapedAt: "2026-06-02T12:00:00Z"
  },
  {
    id: "gne-07",
    name: "Rishita Manhattan",
    developer: "Rishita Developers",
    microMarket: "Gomti Nagar Extension",
    configuration: "3 BHK",
    bsp: 6800,
    plc: 300,
    carpetAreaSqFt: 1350,
    superBuiltupAreaSqFt: 1890,
    loadingFactor: 0.40,
    css: 7,
    previousBsp: 6700,
    priceMomentum: 4.9,
    lastScrapedAt: "2026-06-02T12:00:00Z"
  },
  {
    id: "gne-08",
    name: "Rishita Manhattan Tower A",
    developer: "Rishita Developers",
    microMarket: "Gomti Nagar Extension",
    configuration: "2 BHK",
    bsp: 6600,
    plc: 200,
    carpetAreaSqFt: 1050,
    superBuiltupAreaSqFt: 1420,
    loadingFactor: 0.35,
    css: 8,
    previousBsp: 6550,
    priceMomentum: 5.6,
    lastScrapedAt: "2026-06-02T12:00:00Z"
  },
  {
    id: "gne-09",
    name: "DLF My Pad",
    developer: "DLF",
    microMarket: "Gomti Nagar Extension",
    configuration: "2 BHK",
    bsp: 8900,
    plc: 600,
    carpetAreaSqFt: 950,
    superBuiltupAreaSqFt: 1350,
    loadingFactor: 0.42,
    css: 10,
    previousBsp: 8850,
    priceMomentum: 7.2,
    lastScrapedAt: "2026-06-02T12:00:00Z"
  },
  {
    id: "gne-10",
    name: "Shalimar One World Valencia",
    developer: "Shalimar Group",
    microMarket: "Gomti Nagar Extension",
    configuration: "4 BHK",
    bsp: 8500,
    plc: 550,
    carpetAreaSqFt: 2200,
    superBuiltupAreaSqFt: 3050,
    loadingFactor: 0.38,
    css: 6,
    previousBsp: 8450,
    priceMomentum: 3.8,
    lastScrapedAt: "2026-06-02T12:00:00Z"
  },

  // Vibhuti Khand (9 projects)
  {
    id: "vk-01",
    name: "Shalimar Titanium Towers",
    developer: "Shalimar Group",
    microMarket: "Vibhuti Khand",
    configuration: "4 BHK",
    bsp: 9200,
    plc: 650,
    carpetAreaSqFt: 2500,
    superBuiltupAreaSqFt: 3450,
    loadingFactor: 0.38,
    css: 9,
    previousBsp: 9150,
    priceMomentum: 6.8,
    lastScrapedAt: "2026-06-02T12:00:00Z"
  },
  {
    id: "vk-02",
    name: "Shalimar Corporate Plaza",
    developer: "Shalimar Group",
    microMarket: "Vibhuti Khand",
    configuration: "3 BHK",
    bsp: 8800,
    plc: 500,
    carpetAreaSqFt: 1600,
    superBuiltupAreaSqFt: 2160,
    loadingFactor: 0.35,
    css: 8,
    previousBsp: 8750,
    priceMomentum: 5.9,
    lastScrapedAt: "2026-06-02T12:00:00Z"
  },
  {
    id: "vk-03",
    name: "Omaxe Heights Vibhuti",
    developer: "Omaxe",
    microMarket: "Vibhuti Khand",
    configuration: "3 BHK",
    bsp: 7400,
    plc: 400,
    carpetAreaSqFt: 1400,
    superBuiltupAreaSqFt: 1960,
    loadingFactor: 0.40,
    css: 10,
    previousBsp: 7400,
    priceMomentum: 7.5,
    lastScrapedAt: "2026-06-02T12:00:00Z"
  },
  {
    id: "vk-04",
    name: "Omaxe Legend",
    developer: "Omaxe",
    microMarket: "Vibhuti Khand",
    configuration: "4 BHK",
    bsp: 7900,
    plc: 450,
    carpetAreaSqFt: 2000,
    superBuiltupAreaSqFt: 2800,
    loadingFactor: 0.40,
    css: 8,
    previousBsp: 7850,
    priceMomentum: 5.4,
    lastScrapedAt: "2026-06-02T12:00:00Z"
  },
  {
    id: "vk-05",
    name: "Eldeco Corporate Tower VK",
    developer: "Eldeco Group",
    microMarket: "Vibhuti Khand",
    configuration: "2 BHK",
    bsp: 7200,
    plc: 300,
    carpetAreaSqFt: 1150,
    superBuiltupAreaSqFt: 1580,
    loadingFactor: 0.37,
    css: 9,
    previousBsp: 7150,
    priceMomentum: 6.2,
    lastScrapedAt: "2026-06-02T12:00:00Z"
  },
  {
    id: "vk-06",
    name: "Eldeco Elegance",
    developer: "Eldeco Group",
    microMarket: "Vibhuti Khand",
    configuration: "3 BHK",
    bsp: 7600,
    plc: 350,
    carpetAreaSqFt: 1500,
    superBuiltupAreaSqFt: 2050,
    loadingFactor: 0.37,
    css: 10,
    previousBsp: 7600,
    priceMomentum: 7.8,
    lastScrapedAt: "2026-06-02T12:00:00Z"
  },
  {
    id: "vk-07",
    name: "Rishita Executive Towers",
    developer: "Rishita Developers",
    microMarket: "Vibhuti Khand",
    configuration: "3 BHK",
    bsp: 7900,
    plc: 400,
    carpetAreaSqFt: 1450,
    superBuiltupAreaSqFt: 2000,
    loadingFactor: 0.38,
    css: 5,
    previousBsp: 7800,
    priceMomentum: 3.4,
    lastScrapedAt: "2026-06-02T12:00:00Z"
  },
  {
    id: "vk-08",
    name: "DLF Vibhuti Court",
    developer: "DLF",
    microMarket: "Vibhuti Khand",
    configuration: "4 BHK",
    bsp: 9600,
    plc: 700,
    carpetAreaSqFt: 2600,
    superBuiltupAreaSqFt: 3640,
    loadingFactor: 0.40,
    css: 8,
    previousBsp: 9500,
    priceMomentum: 5.8,
    lastScrapedAt: "2026-06-02T12:00:00Z"
  },
  {
    id: "vk-09",
    name: "Shalimar Emerald Tower",
    developer: "Shalimar Group",
    microMarket: "Vibhuti Khand",
    configuration: "2 BHK",
    bsp: 8100,
    plc: 350,
    carpetAreaSqFt: 1080,
    superBuiltupAreaSqFt: 1460,
    loadingFactor: 0.35,
    css: 4,
    previousBsp: 8000,
    priceMomentum: 2.5,
    lastScrapedAt: "2026-06-02T12:00:00Z"
  },

  // Shaheed Path (10 projects)
  {
    id: "sp-01",
    name: "Rishita Celebrity Greens",
    developer: "Rishita Developers",
    microMarket: "Shaheed Path",
    configuration: "3 BHK",
    bsp: 6400,
    plc: 250,
    carpetAreaSqFt: 1300,
    superBuiltupAreaSqFt: 1780,
    loadingFactor: 0.37,
    css: 7,
    previousBsp: 6300,
    priceMomentum: 4.6,
    lastScrapedAt: "2026-06-02T12:00:00Z"
  },
  {
    id: "sp-02",
    name: "Rishita Serenity",
    developer: "Rishita Developers",
    microMarket: "Shaheed Path",
    configuration: "2 BHK",
    bsp: 6000,
    plc: 200,
    carpetAreaSqFt: 1000,
    superBuiltupAreaSqFt: 1360,
    loadingFactor: 0.36,
    css: 9,
    previousBsp: 5900,
    priceMomentum: 6.4,
    lastScrapedAt: "2026-06-02T12:00:00Z"
  },
  {
    id: "sp-03",
    name: "Shalimar Mannat Extension",
    developer: "Shalimar Group",
    microMarket: "Shaheed Path",
    configuration: "2 BHK",
    bsp: 5900,
    plc: 220,
    carpetAreaSqFt: 980,
    superBuiltupAreaSqFt: 1320,
    loadingFactor: 0.35,
    css: 8,
    previousBsp: 5850,
    priceMomentum: 5.5,
    lastScrapedAt: "2026-06-02T12:00:00Z"
  },
  {
    id: "sp-04",
    name: "Shalimar Garden Bay Heights",
    developer: "Shalimar Group",
    microMarket: "Shaheed Path",
    configuration: "3 BHK",
    bsp: 6700,
    plc: 300,
    carpetAreaSqFt: 1420,
    superBuiltupAreaSqFt: 1940,
    loadingFactor: 0.37,
    css: 5,
    previousBsp: 6600,
    priceMomentum: 3.1,
    lastScrapedAt: "2026-06-02T12:00:00Z"
  },
  {
    id: "sp-05",
    name: "Eldeco Shaheed Path Studio",
    developer: "Eldeco Group",
    microMarket: "Shaheed Path",
    configuration: "2 BHK",
    bsp: 6100,
    plc: 250,
    carpetAreaSqFt: 1050,
    superBuiltupAreaSqFt: 1450,
    loadingFactor: 0.38,
    css: 6,
    previousBsp: 6000,
    priceMomentum: 4.0,
    lastScrapedAt: "2026-06-02T12:00:00Z"
  },
  {
    id: "sp-06",
    name: "Eldeco Saubhagyam",
    developer: "Eldeco Group",
    microMarket: "Shaheed Path",
    configuration: "3 BHK",
    bsp: 6500,
    plc: 300,
    carpetAreaSqFt: 1380,
    superBuiltupAreaSqFt: 1900,
    loadingFactor: 0.38,
    css: 9,
    previousBsp: 6450,
    priceMomentum: 6.8,
    lastScrapedAt: "2026-06-02T12:00:00Z"
  },
  {
    id: "sp-07",
    name: "Omaxe Ananda",
    developer: "Omaxe",
    microMarket: "Shaheed Path",
    configuration: "3 BHK",
    bsp: 6300,
    plc: 280,
    carpetAreaSqFt: 1320,
    superBuiltupAreaSqFt: 1845,
    loadingFactor: 0.40,
    css: 8,
    previousBsp: 6250,
    priceMomentum: 5.7,
    lastScrapedAt: "2026-06-02T12:00:00Z"
  },
  {
    id: "sp-08",
    name: "Omaxe Grand",
    developer: "Omaxe",
    microMarket: "Shaheed Path",
    configuration: "4 BHK",
    bsp: 6800,
    plc: 400,
    carpetAreaSqFt: 1900,
    superBuiltupAreaSqFt: 2660,
    loadingFactor: 0.40,
    css: 7,
    previousBsp: 6750,
    priceMomentum: 4.8,
    lastScrapedAt: "2026-06-02T12:00:00Z"
  },
  {
    id: "sp-09",
    name: "DLF Garden City Enclave",
    developer: "DLF",
    microMarket: "Shaheed Path",
    configuration: "3 BHK",
    bsp: 7800,
    plc: 450,
    carpetAreaSqFt: 1550,
    superBuiltupAreaSqFt: 2185,
    loadingFactor: 0.41,
    css: 6,
    previousBsp: 7700,
    priceMomentum: 3.9,
    lastScrapedAt: "2026-06-02T12:00:00Z"
  },
  {
    id: "sp-10",
    name: "Rishita Manhattan Shaheed",
    developer: "Rishita Developers",
    microMarket: "Shaheed Path",
    configuration: "4 BHK",
    bsp: 7200,
    plc: 350,
    carpetAreaSqFt: 2150,
    superBuiltupAreaSqFt: 2980,
    loadingFactor: 0.39,
    css: 4,
    previousBsp: 7100,
    priceMomentum: 2.2,
    lastScrapedAt: "2026-06-02T12:00:00Z"
  },

  // Sushant Golf City (9 projects)
  {
    id: "sgc-01",
    name: "Ansal API Celebrity Meadows",
    developer: "Eldeco Group", // Linked to main developers
    microMarket: "Sushant Golf City",
    configuration: "3 BHK",
    bsp: 5800,
    plc: 200,
    carpetAreaSqFt: 1350,
    superBuiltupAreaSqFt: 1860,
    loadingFactor: 0.38,
    css: 9,
    previousBsp: 5750,
    priceMomentum: 6.1,
    lastScrapedAt: "2026-06-02T12:00:00Z"
  },
  {
    id: "sgc-02",
    name: "Eldeco Golf Meadows",
    developer: "Eldeco Group",
    microMarket: "Sushant Golf City",
    configuration: "4 BHK",
    bsp: 6700,
    plc: 400,
    carpetAreaSqFt: 2050,
    superBuiltupAreaSqFt: 2850,
    loadingFactor: 0.39,
    css: 8,
    previousBsp: 6600,
    priceMomentum: 5.3,
    lastScrapedAt: "2026-06-02T12:00:00Z"
  },
  {
    id: "sgc-03",
    name: "Shalimar Garden Bay Golf",
    developer: "Shalimar Group",
    microMarket: "Sushant Golf City",
    configuration: "3 BHK",
    bsp: 6500,
    plc: 300,
    carpetAreaSqFt: 1400,
    superBuiltupAreaSqFt: 1920,
    loadingFactor: 0.37,
    css: 6,
    previousBsp: 6400,
    priceMomentum: 4.0,
    lastScrapedAt: "2026-06-02T12:00:00Z"
  },
  {
    id: "sgc-04",
    name: "Shalimar Golf Vista",
    developer: "Shalimar Group",
    microMarket: "Sushant Golf City",
    configuration: "2 BHK",
    bsp: 6100,
    plc: 220,
    carpetAreaSqFt: 1050,
    superBuiltupAreaSqFt: 1420,
    loadingFactor: 0.35,
    css: 7,
    previousBsp: 6000,
    priceMomentum: 4.7,
    lastScrapedAt: "2026-06-02T12:00:00Z"
  },
  {
    id: "sgc-05",
    name: "Omaxe Golf Heights",
    developer: "Omaxe",
    microMarket: "Sushant Golf City",
    configuration: "3 BHK",
    bsp: 5900,
    plc: 250,
    carpetAreaSqFt: 1300,
    superBuiltupAreaSqFt: 1820,
    loadingFactor: 0.40,
    css: 8,
    previousBsp: 5850,
    priceMomentum: 5.6,
    lastScrapedAt: "2026-06-02T12:00:00Z"
  },
  {
    id: "sgc-06",
    name: "Omaxe Metro City Villa",
    developer: "Omaxe",
    microMarket: "Sushant Golf City",
    configuration: "4 BHK",
    bsp: 7100,
    plc: 450,
    carpetAreaSqFt: 2200,
    superBuiltupAreaSqFt: 3080,
    loadingFactor: 0.40,
    css: 5,
    previousBsp: 7000,
    priceMomentum: 3.2,
    lastScrapedAt: "2026-06-02T12:00:00Z"
  },
  {
    id: "sgc-07",
    name: "Rishita Golf Crest",
    developer: "Rishita Developers",
    microMarket: "Sushant Golf City",
    configuration: "3 BHK",
    bsp: 6600,
    plc: 300,
    carpetAreaSqFt: 1380,
    superBuiltupAreaSqFt: 1890,
    loadingFactor: 0.37,
    css: 4,
    previousBsp: 6500,
    priceMomentum: 2.3,
    lastScrapedAt: "2026-06-02T12:00:00Z"
  },
  {
    id: "sgc-08",
    name: "DLF Golf Enclave",
    developer: "DLF",
    microMarket: "Sushant Golf City",
    configuration: "4 BHK",
    bsp: 8800,
    plc: 600,
    carpetAreaSqFt: 2400,
    superBuiltupAreaSqFt: 3360,
    loadingFactor: 0.40,
    css: 9,
    previousBsp: 8700,
    priceMomentum: 6.6,
    lastScrapedAt: "2026-06-02T12:00:00Z"
  },
  {
    id: "sgc-09",
    name: "Eldeco Golf Villas",
    developer: "Eldeco Group",
    microMarket: "Sushant Golf City",
    configuration: "4 BHK",
    bsp: 7900,
    plc: 500,
    carpetAreaSqFt: 2600,
    superBuiltupAreaSqFt: 3560,
    loadingFactor: 0.37,
    css: 7,
    previousBsp: 7800,
    priceMomentum: 4.9,
    lastScrapedAt: "2026-06-02T12:00:00Z"
  },

  // Hazratganj Core Micro-Market (9 projects to reach 47 total)
  {
    id: "hg-01",
    name: "Shalimar Grand Hazratganj",
    developer: "Shalimar Group",
    microMarket: "Hazratganj",
    configuration: "4 BHK",
    bsp: 12500,
    plc: 900,
    carpetAreaSqFt: 2800,
    superBuiltupAreaSqFt: 3850,
    loadingFactor: 0.375,
    css: 10,
    previousBsp: 12500,
    priceMomentum: 9.8,
    lastScrapedAt: "2026-06-02T12:00:00Z"
  },
  {
    id: "hg-02",
    name: "Shalimar Imperial",
    developer: "Shalimar Group",
    microMarket: "Hazratganj",
    configuration: "3 BHK",
    bsp: 11000,
    plc: 800,
    carpetAreaSqFt: 1800,
    superBuiltupAreaSqFt: 2450,
    loadingFactor: 0.36,
    css: 9,
    previousBsp: 10900,
    priceMomentum: 8.5,
    lastScrapedAt: "2026-06-02T12:00:00Z"
  },
  {
    id: "hg-03",
    name: "Eldeco Twin Towers Ganj",
    developer: "Eldeco Group",
    microMarket: "Hazratganj",
    configuration: "3 BHK",
    bsp: 9800,
    plc: 600,
    carpetAreaSqFt: 1650,
    superBuiltupAreaSqFt: 2260,
    loadingFactor: 0.37,
    css: 8,
    previousBsp: 9750,
    priceMomentum: 7.1,
    lastScrapedAt: "2026-06-02T12:00:00Z"
  },
  {
    id: "hg-04",
    name: "Omaxe Ganj Plaza Residences",
    developer: "Omaxe",
    microMarket: "Hazratganj",
    configuration: "3 BHK",
    bsp: 9500,
    plc: 550,
    carpetAreaSqFt: 1550,
    superBuiltupAreaSqFt: 2170,
    loadingFactor: 0.40,
    css: 10,
    previousBsp: 9500,
    priceMomentum: 8.2,
    lastScrapedAt: "2026-06-02T12:00:00Z"
  },
  {
    id: "hg-05",
    name: "DLF Capital Court",
    developer: "DLF",
    microMarket: "Hazratganj",
    configuration: "4 BHK",
    bsp: 13500,
    plc: 1000,
    carpetAreaSqFt: 3000,
    superBuiltupAreaSqFt: 4200,
    loadingFactor: 0.40,
    css: 8,
    previousBsp: 13200,
    priceMomentum: 6.9,
    lastScrapedAt: "2026-06-02T12:00:00Z"
  },
  {
    id: "hg-06",
    name: "Rishita Hazratganj Heritage",
    developer: "Rishita Developers",
    microMarket: "Hazratganj",
    configuration: "3 BHK",
    bsp: 10200,
    plc: 700,
    carpetAreaSqFt: 1700,
    superBuiltupAreaSqFt: 2320,
    loadingFactor: 0.36,
    css: 6,
    previousBsp: 10100,
    priceMomentum: 4.5,
    lastScrapedAt: "2026-06-02T12:00:00Z"
  },
  {
    id: "hg-07",
    name: "Shalimar Ganj Villa Project",
    developer: "Shalimar Group",
    microMarket: "Hazratganj",
    configuration: "4 BHK",
    bsp: 14000,
    plc: 1100,
    carpetAreaSqFt: 3500,
    superBuiltupAreaSqFt: 4760,
    loadingFactor: 0.36,
    css: 4,
    previousBsp: 13900,
    priceMomentum: 2.9,
    lastScrapedAt: "2026-06-02T12:00:00Z"
  },
  {
    id: "hg-08",
    name: "Eldeco Mansionette",
    developer: "Eldeco Group",
    microMarket: "Hazratganj",
    configuration: "4 BHK",
    bsp: 12100,
    plc: 850,
    carpetAreaSqFt: 2700,
    superBuiltupAreaSqFt: 3700,
    loadingFactor: 0.37,
    css: 7,
    previousBsp: 12000,
    priceMomentum: 5.1,
    lastScrapedAt: "2026-06-02T12:00:00Z"
  },
  {
    id: "hg-09",
    name: "Omaxe Ganj Residency",
    developer: "Omaxe",
    microMarket: "Hazratganj",
    configuration: "2 BHK",
    bsp: 8800,
    plc: 400,
    carpetAreaSqFt: 1100,
    superBuiltupAreaSqFt: 1540,
    loadingFactor: 0.40,
    css: 9,
    previousBsp: 8700,
    priceMomentum: 6.9,
    lastScrapedAt: "2026-06-02T12:00:00Z"
  }
];

// Helper to simulate CRUD updates on the mock memory DB.
// Using standard node global scope to act as a singleton database store during Edge / API requests.
declare global {
  var smmisProjects: RealEstateProject[] | undefined;
  var smmisAnomalies: AnomalyLog[] | undefined;
}

export function getDatabase() {
  if (!global.smmisProjects) {
    global.smmisProjects = JSON.parse(JSON.stringify(baselineProjects));
  }
  return global.smmisProjects!;
}

export function getAnomalies() {
  if (!global.smmisAnomalies) {
    global.smmisAnomalies = [];
  }
  return global.smmisAnomalies!;
}

export function updateProject(id: string, updates: Partial<RealEstateProject>) {
  const db = getDatabase();
  const index = db.findIndex(p => p.id === id);
  if (index !== -1) {
    db[index] = { ...db[index], ...updates };
    return db[index];
  }
  return null;
}

export function addAnomaly(anomaly: Omit<AnomalyLog, 'id' | 'timestamp'>) {
  const anomalies = getAnomalies();
  const newAnomaly: AnomalyLog = {
    ...anomaly,
    id: `anomaly-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    timestamp: new Date().toISOString()
  };
  anomalies.unshift(newAnomaly); // newest first
  return newAnomaly;
}

export function clearAnomalies() {
  global.smmisAnomalies = [];
}
