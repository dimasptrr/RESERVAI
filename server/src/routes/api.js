import express from "express";
import { FIELDS_DATA } from "../data/wellsData.js";

const router = express.Router();

// GET /api/fields - List fields and their available datasets
router.get("/fields", (req, res) => {
  const fields = Object.keys(FIELDS_DATA).map((key) => ({
    name: key,
    basin: FIELDS_DATA[key].basin,
    operator: FIELDS_DATA[key].operator,
    datasets: FIELDS_DATA[key].datasets
  }));
  res.json({ success: true, data: fields });
});

// GET /api/wells - List wells for selected field & dataset
router.get("/wells", (req, res) => {
  const fieldKey = req.query.field || "Donggi";
  const fieldObj = FIELDS_DATA[fieldKey] || FIELDS_DATA["Donggi"];

  const wellsList = fieldObj.wells.map((w) => ({
    id: w.id,
    name: w.name,
    field: w.field,
    coordinates: w.coordinates,
    crossSectionX: w.crossSectionX,
    tdDepth: w.tdDepth,
    reservoirZone: w.reservoirZone,
    mainLithofacies: w.mainLithofacies,
    reservoirPotential: w.reservoirPotential,
    potentialProb: w.potentialProb,
    h2sRiskLevel: w.h2sRiskLevel,
    h2sPpm: w.h2sPpm,
    h2sDisplay: w.h2sDisplay,
    riskColor: w.riskColor,
    status: w.status,
    drillingRecommendation: w.drillingRecommendation
  }));

  res.json({
    success: true,
    field: fieldKey,
    wells: wellsList
  });
});

// GET /api/wells/:id - Well details with full petrophysical depth logs
router.get("/wells/:id", (req, res) => {
  const { id } = req.params;
  const fieldKey = req.query.field;

  let foundWell = null;

  if (fieldKey && FIELDS_DATA[fieldKey]) {
    foundWell = FIELDS_DATA[fieldKey].wells.find((w) => w.id === id);
  } else {
    for (const key of Object.keys(FIELDS_DATA)) {
      const well = FIELDS_DATA[key].wells.find((w) => w.id === id);
      if (well) {
        foundWell = well;
        break;
      }
    }
  }

  if (!foundWell) {
    return res.status(404).json({ success: false, message: `Well with id ${id} not found.` });
  }

  res.json({ success: true, data: foundWell });
});

// GET /api/field-summary - Summary KPIs for Field Card
router.get("/field-summary", (req, res) => {
  const fieldKey = req.query.field || "Donggi";
  const fieldObj = FIELDS_DATA[fieldKey] || FIELDS_DATA["Donggi"];

  res.json({
    success: true,
    field: fieldKey,
    summary: fieldObj.summary,
    totalWells: fieldObj.wells.length,
    highRiskWells: fieldObj.wells.filter((w) => w.h2sRiskLevel === "High").length,
    medRiskWells: fieldObj.wells.filter((w) => w.h2sRiskLevel === "Medium").length,
    lowRiskWells: fieldObj.wells.filter((w) => w.h2sRiskLevel === "Low").length
  });
});

// GET /api/cross-section - Cross-section alignment & wells
router.get("/cross-section", (req, res) => {
  const fieldKey = req.query.field || "Donggi";
  const fieldObj = FIELDS_DATA[fieldKey] || FIELDS_DATA["Donggi"];

  res.json({
    success: true,
    field: fieldKey,
    line: fieldObj.crossSectionLine,
    wells: fieldObj.wells.map((w) => ({
      id: w.id,
      name: w.name,
      crossSectionX: w.crossSectionX,
      tdDepth: w.tdDepth,
      riskColor: w.riskColor,
      reservoirZone: w.reservoirZone,
      h2sRiskLevel: w.h2sRiskLevel
    }))
  });
});

// POST /api/predict - AI Reservoir & H2S Risk Screening simulation model
router.post("/predict", (req, res) => {
  const { depth, gammaRay, resistivity, density, porosity, formationTemp } = req.body;

  const d = Number(depth) || 1300;
  const gr = Number(gammaRay) || 45;
  const rt = Number(resistivity) || 55;
  const rhob = Number(density) || 2.25;
  const phi = Number(porosity) || 18;
  const temp = Number(formationTemp) || 120; // Deg C

  // Simplified AI lithofacies & reservoir screening logic
  let litho = "Sandstone";
  if (gr > 75) litho = "Shale";
  else if (rhob > 2.6) litho = "Tight Carbonate / Limestone";
  else if (phi > 15 && gr < 50) litho = "Porous Sandstone";

  // Reservoir probability based on GR, RT, Porosity
  let prob = 0.5;
  if (gr < 55) prob += 0.25;
  if (rt > 20) prob += 0.15;
  if (phi > 14) prob += 0.1;
  if (gr > 80) prob = 0.12;
  prob = Math.min(0.98, Math.max(0.05, prob));

  // H2S risk screening: in Banggai basin, deep hot carbonate/sandstone with thermochemical sulfate reduction (TSR) > 100°C generates high H2S
  let h2sPpm = 50;
  if (temp > 100 && d > 1200) {
    h2sPpm = Math.round(800 + (temp - 100) * 35 + (rt > 30 ? 250 : 50));
  } else if (temp > 80) {
    h2sPpm = Math.round(250 + (temp - 80) * 15);
  }

  let h2sRiskLevel = "Low";
  if (h2sPpm >= 1000) h2sRiskLevel = "High";
  else if (h2sPpm >= 100) h2sRiskLevel = "Medium";

  res.json({
    success: true,
    prediction: {
      depth: d,
      lithofacies: litho,
      reservoirProbability: Number(prob.toFixed(2)),
      potentialCategory: prob >= 0.7 ? "High" : prob >= 0.4 ? "Medium" : "Low",
      h2sPpm,
      h2sRiskLevel,
      safetyStatus:
        h2sRiskLevel === "High"
          ? "CRITICAL HAZARD - IDLH Level (>1000 ppm)"
          : h2sRiskLevel === "Medium"
          ? "MODERATE HAZARD (100 - 1000 ppm)"
          : "ACCEPTABLE / SAFE RANGE (<100 ppm)"
    }
  });
});

export default router;
