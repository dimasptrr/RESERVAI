// Geological & Petrophysical dataset for Pertamina EP Fields (Banggai Basin: Donggi, Senoro, Matindok)

export const FIELDS_DATA = {
  Donggi: {
    name: "Donggi",
    basin: "Banggai Basin, Central Sulawesi",
    operator: "Pertamina EP / JOB Pertamina-Medco Tomori",
    datasets: ["FORCE 2020 + Donggi", "Donggi Well Logs"],
    summary: {
      reservoirArea: "42.6 km²",
      highRiskWellsCount: 2,
      totalWells: 5,
      avgPorosity: "18.4%",
      avgPermeability: "145 mD",
      dominantGasType: "Sour Gas (CH₄ + H₂S + CO₂)",
      formationTarget: "Minahaki & Tacipi Formation",
      estimatedReserves: "1.2 TCF"
    },
    wells: [
      {
        id: "WW-01",
        name: "WW-01",
        field: "Donggi",
        coordinates: { x: 125, y: 130, lat: -1.352, lng: 122.518 },
        crossSectionX: 120,
        tdDepth: 1650,
        reservoirZone: "1,180 – 1,290 m",
        mainLithofacies: "Limestone / Calcareous Shale",
        reservoirPotential: "Low",
        potentialProb: 0.35,
        h2sRiskLevel: "Low",
        h2sPpm: 45,
        h2sDisplay: "Low (~45 ppm)",
        riskColor: "#16A34A",
        status: "Active Exploration",
        drillingRecommendation: "Standard BOP with routine sour gas monitoring. Conventional API steel grade casing acceptable.",
        logs: generateWellLogs(1000, 1650, 1200, 1280, 0.35, 45, "Limestone")
      },
      {
        id: "WW-02",
        name: "WW-02",
        field: "Donggi",
        coordinates: { x: 270, y: 232, lat: -1.378, lng: 122.542 },
        crossSectionX: 320,
        tdDepth: 1700,
        reservoirZone: "1,248 – 1,372 m",
        mainLithofacies: "Sandstone",
        reservoirPotential: "High",
        potentialProb: 0.87,
        h2sRiskLevel: "High",
        h2sPpm: 1320,
        h2sDisplay: "High (~1,320 ppm)",
        riskColor: "#DC2626",
        status: "Sweet Gas Discovery / High H2S Hazard",
        drillingRecommendation: "CRITICAL: Mandatory NACE MR0175 compliant tubulars (C-90/T-95). Automatic H2S scavengers in mud system, positive pressure SCBA required on rig floor.",
        logs: generateWellLogs(1000, 1700, 1248, 1372, 0.87, 1320, "Sandstone")
      },
      {
        id: "WW-03",
        name: "WW-03",
        field: "Donggi",
        coordinates: { x: 285, y: 108, lat: -1.345, lng: 122.545 },
        crossSectionX: 215,
        tdDepth: 1950,
        reservoirZone: "1,210 – 1,340 m",
        mainLithofacies: "Sandstone",
        reservoirPotential: "High",
        potentialProb: 0.81,
        h2sRiskLevel: "High",
        h2sPpm: 1150,
        h2sDisplay: "High (~1,150 ppm)",
        riskColor: "#DC2626",
        status: "Delineation Well",
        drillingRecommendation: "CRITICAL: Strict H2S zone drilling protocol. High-density synthetic mud, dual gas flare stacks with continuous pilot igniters.",
        logs: generateWellLogs(1000, 1950, 1210, 1340, 0.81, 1150, "Sandstone")
      },
      {
        id: "WW-04",
        name: "WW-04",
        field: "Donggi",
        coordinates: { x: 385, y: 168, lat: -1.362, lng: 122.568 },
        crossSectionX: 415,
        tdDepth: 1750,
        reservoirZone: "1,280 – 1,410 m",
        mainLithofacies: "Siltstone / Fine Sand",
        reservoirPotential: "Medium",
        potentialProb: 0.58,
        h2sRiskLevel: "Medium",
        h2sPpm: 480,
        h2sDisplay: "Medium (~480 ppm)",
        riskColor: "#FACC15",
        status: "Appraisal Well",
        drillingRecommendation: "H2S detection alarms set at 10 ppm (low alarm) and 20 ppm (high alarm). Chemically treated mud with zinc oxide scavengers.",
        logs: generateWellLogs(1000, 1750, 1280, 1410, 0.58, 480, "Siltstone")
      },
      {
        id: "WW-05",
        name: "WW-05",
        field: "Donggi",
        coordinates: { x: 465, y: 228, lat: -1.375, lng: 122.585 },
        crossSectionX: 500,
        tdDepth: 1850,
        reservoirZone: "1,310 – 1,450 m",
        mainLithofacies: "Marl / Tight Carbonate",
        reservoirPotential: "Low",
        potentialProb: 0.38,
        h2sRiskLevel: "Low",
        h2sPpm: 70,
        h2sDisplay: "Low (~70 ppm)",
        riskColor: "#16A34A",
        status: "Flank Delineation",
        drillingRecommendation: "Standard operations with portable gas detector units. Routine driller briefing on sulfur safety.",
        logs: generateWellLogs(1000, 1850, 1310, 1450, 0.38, 70, "Marl")
      }
    ],
    crossSectionLine: {
      from: { name: "A", x: 112, y: 203 },
      to: { name: "A'", x: 534, y: 272 }
    }
  },
  Senoro: {
    name: "Senoro",
    basin: "Banggai Basin, Central Sulawesi",
    operator: "Pertamina EP / JOB Pertamina-Medco Tomori",
    datasets: ["Senoro Gas Field 3D Logs", "Regional Sulawesi Basin"],
    summary: {
      reservoirArea: "58.2 km²",
      highRiskWellsCount: 3,
      totalWells: 4,
      avgPorosity: "21.2%",
      avgPermeability: "220 mD",
      dominantGasType: "Carbonate Sour Gas",
      formationTarget: "Minahaki Carbonate Build-up",
      estimatedReserves: "2.1 TCF"
    },
    wells: [
      {
        id: "SNR-01",
        name: "SNR-01",
        field: "Senoro",
        coordinates: { x: 180, y: 150, lat: -1.412, lng: 122.610 },
        crossSectionX: 160,
        tdDepth: 1800,
        reservoirZone: "1,310 – 1,490 m",
        mainLithofacies: "Reefal Carbonate",
        reservoirPotential: "High",
        potentialProb: 0.92,
        h2sRiskLevel: "High",
        h2sPpm: 1850,
        h2sDisplay: "High (~1,850 ppm)",
        riskColor: "#DC2626",
        status: "Production Well",
        drillingRecommendation: "Severe sour gas precautions. Incoloy/Duplex stainless steel completions, continuous corrosion inhibitor injection.",
        logs: generateWellLogs(1000, 1800, 1310, 1490, 0.92, 1850, "Carbonate")
      },
      {
        id: "SNR-02",
        name: "SNR-02",
        field: "Senoro",
        coordinates: { x: 310, y: 210, lat: -1.425, lng: 122.635 },
        crossSectionX: 290,
        tdDepth: 1920,
        reservoirZone: "1,350 – 1,510 m",
        mainLithofacies: "Dolomitic Limestone",
        reservoirPotential: "High",
        potentialProb: 0.89,
        h2sRiskLevel: "High",
        h2sPpm: 1600,
        h2sDisplay: "High (~1,600 ppm)",
        riskColor: "#DC2626",
        status: "Gas Injector / Producer",
        drillingRecommendation: "High risk zone. Full NACE MR0175 compliant rig equipment, emergency evacuation siren system active.",
        logs: generateWellLogs(1000, 1920, 1350, 1510, 0.89, 1600, "Carbonate")
      },
      {
        id: "SNR-03",
        name: "SNR-03",
        field: "Senoro",
        coordinates: { x: 420, y: 140, lat: -1.398, lng: 122.650 },
        crossSectionX: 430,
        tdDepth: 1750,
        reservoirZone: "1,290 – 1,420 m",
        mainLithofacies: "Bioclastic Packstone",
        reservoirPotential: "Medium",
        potentialProb: 0.65,
        h2sRiskLevel: "Medium",
        h2sPpm: 650,
        h2sDisplay: "Medium (~650 ppm)",
        riskColor: "#FACC15",
        status: "Delineation",
        drillingRecommendation: "Continuous gas monitoring, H2S scavenger pumps ready on stand-by.",
        logs: generateWellLogs(1000, 1750, 1290, 1420, 0.65, 650, "Carbonate")
      },
      {
        id: "SNR-04",
        name: "SNR-04",
        field: "Senoro",
        coordinates: { x: 490, y: 250, lat: -1.440, lng: 122.670 },
        crossSectionX: 510,
        tdDepth: 1880,
        reservoirZone: "1,400 – 1,480 m",
        mainLithofacies: "Argillaceous Limestone",
        reservoirPotential: "Low",
        potentialProb: 0.41,
        h2sRiskLevel: "High",
        h2sPpm: 1100,
        h2sDisplay: "High (~1,100 ppm)",
        riskColor: "#DC2626",
        status: "Exploration Extension",
        drillingRecommendation: "Sour environment despite low reservoir quality. High sulfide stress cracking hazard.",
        logs: generateWellLogs(1000, 1880, 1400, 1480, 0.41, 1100, "Limestone")
      }
    ],
    crossSectionLine: {
      from: { name: "B", x: 130, y: 160 },
      to: { name: "B'", x: 520, y: 260 }
    }
  },
  Matindok: {
    name: "Matindok",
    basin: "Banggai Basin, Central Sulawesi",
    operator: "Pertamina EP",
    datasets: ["Matindok Sour Gas Complex Logs"],
    summary: {
      reservoirArea: "36.8 km²",
      highRiskWellsCount: 3,
      totalWells: 3,
      avgPorosity: "16.8%",
      avgPermeability: "95 mD",
      dominantGasType: "Extreme Sour Gas (H₂S up to 8%)",
      formationTarget: "Minahaki Platform Carbonates",
      estimatedReserves: "0.85 TCF"
    },
    wells: [
      {
        id: "MTD-01",
        name: "MTD-01",
        field: "Matindok",
        coordinates: { x: 200, y: 170, lat: -1.280, lng: 122.420 },
        crossSectionX: 200,
        tdDepth: 1820,
        reservoirZone: "1,320 – 1,460 m",
        mainLithofacies: "Platform Carbonate",
        reservoirPotential: "High",
        potentialProb: 0.84,
        h2sRiskLevel: "High",
        h2sPpm: 4500,
        h2sDisplay: "High (~4,500 ppm)",
        riskColor: "#DC2626",
        status: "Central Production",
        drillingRecommendation: "EXTREME SOUR HAZARD (>4000 ppm). Certified sour gas rig crew, automatic well shut-in valves (SSSV), full SCBA support.",
        logs: generateWellLogs(1000, 1820, 1320, 1460, 0.84, 4500, "Carbonate")
      },
      {
        id: "MTD-02",
        name: "MTD-02",
        field: "Matindok",
        coordinates: { x: 330, y: 190, lat: -1.295, lng: 122.445 },
        crossSectionX: 340,
        tdDepth: 1900,
        reservoirZone: "1,300 – 1,440 m",
        mainLithofacies: "Vuggy Dolomite",
        reservoirPotential: "High",
        potentialProb: 0.88,
        h2sRiskLevel: "High",
        h2sPpm: 3800,
        h2sDisplay: "High (~3,800 ppm)",
        riskColor: "#DC2626",
        status: "Sweetening Plant Feed",
        drillingRecommendation: "Special metallurgy casing, gas flaring with thermal oxidizer units, wind socks & multiple assembly points.",
        logs: generateWellLogs(1000, 1900, 1300, 1440, 0.88, 3800, "Dolomite")
      },
      {
        id: "MTD-03",
        name: "MTD-03",
        field: "Matindok",
        coordinates: { x: 440, y: 220, lat: -1.310, lng: 122.470 },
        crossSectionX: 470,
        tdDepth: 1760,
        reservoirZone: "1,270 – 1,390 m",
        mainLithofacies: "Shaly Carbonate",
        reservoirPotential: "Medium",
        potentialProb: 0.62,
        h2sRiskLevel: "High",
        h2sPpm: 2100,
        h2sDisplay: "High (~2,100 ppm)",
        riskColor: "#DC2626",
        status: "Delineation Well",
        drillingRecommendation: "High lethal concentration potential. Restrict non-essential personnel from drill floor within reservoir section.",
        logs: generateWellLogs(1000, 1760, 1270, 1390, 0.62, 2100, "Carbonate")
      }
    ],
    crossSectionLine: {
      from: { name: "C", x: 120, y: 140 },
      to: { name: "C'", x: 500, y: 240 }
    }
  }
};

// Helper to generate realistic depth curves
function generateWellLogs(startDepth, endDepth, resStart, resEnd, targetProb, targetH2s, mainLitho) {
  const points = [];
  const step = 20;

  for (let d = startDepth; d <= endDepth; d += step) {
    const isReservoir = d >= resStart && d <= resEnd;
    let gr, rt, rhob, nphi, litho, prob, h2sPpm;

    if (isReservoir) {
      // Reservoir zone: lower GR, higher Resistivity, lower RHOB, moderate NPHI
      gr = Math.round(35 + Math.random() * 25);
      rt = Math.round(45 + Math.random() * 60);
      rhob = Number((2.22 + Math.random() * 0.12).toFixed(2));
      nphi = Number((0.18 + Math.random() * 0.08).toFixed(2));
      litho = mainLitho;
      prob = Number((targetProb - 0.05 + Math.random() * 0.1).toFixed(2));
      h2sPpm = Math.round(targetH2s * (0.85 + Math.random() * 0.3));
    } else {
      // Non-reservoir (shale / tight cap rock)
      gr = Math.round(85 + Math.random() * 35);
      rt = Math.round(2 + Math.random() * 6);
      rhob = Number((2.55 + Math.random() * 0.15).toFixed(2));
      nphi = Number((0.32 + Math.random() * 0.08).toFixed(2));
      litho = d < resStart ? "Shale (Cap Rock)" : "Basement / Marl";
      prob = Number((0.08 + Math.random() * 0.15).toFixed(2));
      h2sPpm = Math.round(Math.min(targetH2s * 0.05, 30));
    }

    points.push({
      depth: d,
      gammaRay: gr, // API
      resistivity: rt, // ohm-m
      bulkDensity: rhob, // g/cm3
      neutronPorosity: nphi, // v/v
      lithofacies: litho,
      reservoirProbability: Math.min(1, Math.max(0, prob)),
      h2sPpm: Math.max(0, h2sPpm),
      isReservoirZone: isReservoir
    });
  }

  return points;
}
