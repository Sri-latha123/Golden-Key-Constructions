const express = require('express');
const router = express.Router();

// @route   POST /api/calculator/solar
// @desc    Calculate Solar Capacity, Cost, PM Surya Ghar Govt Subsidy & ROI
router.post('/solar', (req, res) => {
  try {
    const { monthlyBill = 2500, consumerType = 'Residential', availableRoofArea = 400 } = req.body;

    const bill = Number(monthlyBill) || 2500;
    const roofArea = Number(availableRoofArea) || 400;

    // Unit rate benchmark
    const tariffPerUnit = consumerType === 'Residential' ? 7.5 : consumerType === 'Commercial' ? 9.5 : 8.5;
    const monthlyUnits = Math.round(bill / tariffPerUnit);
    const dailyUnits = monthlyUnits / 30;

    // 1 kW generates approx 4.2 units per day
    let recommendedKW = parseFloat((dailyUnits / 4.2).toFixed(1));
    if (recommendedKW < 1) recommendedKW = 1;
    if (recommendedKW > 500) recommendedKW = 500;

    // Roof area check: approx 80-100 sq.ft required per kW
    const requiredRoofArea = Math.round(recommendedKW * 85);
    const isRoofSufficient = roofArea >= requiredRoofArea;

    // Estimated benchmark EPC installation cost (₹60,000 per kW average)
    const baseCostPerKW = consumerType === 'Residential' ? 62000 : 56000;
    const totalCost = Math.round(recommendedKW * baseCostPerKW);

    // Government Subsidy Calculation (PM Surya Ghar Muft Bijli Yojana Scheme norms)
    let subsidy = 0;
    if (consumerType === 'Residential') {
      if (recommendedKW <= 1) {
        subsidy = 30000;
      } else if (recommendedKW <= 2) {
        subsidy = 60000;
      } else {
        subsidy = 78000; // Capped at ₹78,000 for 3kW+
      }
    } else {
      subsidy = 0; // Commercial/Industrial get accelerated tax depreciation instead
    }

    const netInvestment = Math.max(0, totalCost - subsidy);
    const monthlyUnitsGenerated = Math.round(recommendedKW * 125);
    const monthlySavings = Math.round(monthlyUnitsGenerated * tariffPerUnit);
    const annualSavings = Math.round(monthlySavings * 12);
    
    // Payback period
    const paybackYears = annualSavings > 0 ? parseFloat((netInvestment / annualSavings).toFixed(1)) : 0;
    const lifetimeSavings25Years = Math.round((annualSavings * 25) - netInvestment);
    const co2OffsetPerYear = parseFloat((recommendedKW * 1.25).toFixed(2));

    res.json({
      success: true,
      data: {
        consumerType,
        monthlyBill: bill,
        recommendedKW,
        requiredRoofArea,
        roofAreaProvided: roofArea,
        isRoofSufficient,
        totalCost,
        subsidy,
        netInvestment,
        monthlySavings,
        annualSavings,
        paybackYears,
        lifetimeSavings25Years,
        co2OffsetPerYear,
        panelsEstimated: Math.ceil((recommendedKW * 1000) / 540) // 540W Mono PERC panels
      }
    });
  } catch (error) {
    console.error('Solar calculation error:', error);
    res.status(500).json({ success: false, message: 'Calculation failed' });
  }
});

// @route   POST /api/calculator/construction
// @desc    Calculate Civil & Infrastructure Cost Breakdown
router.post('/construction', (req, res) => {
  try {
    const { plotArea = 1500, floors = 2, qualityGrade = 'Premium', projectType = 'Residential' } = req.body;

    const area = Number(plotArea) || 1500;
    const numFloors = Number(floors) || 1;

    // Built up area calculation (average 80% coverage per floor)
    const builtUpArea = Math.round(area * numFloors * 0.85);

    // Rate per sq.ft based on quality grade
    let ratePerSqFt = 1850;
    if (qualityGrade === 'Standard') ratePerSqFt = 1650;
    if (qualityGrade === 'Premium') ratePerSqFt = 2150;
    if (qualityGrade === 'Luxury') ratePerSqFt = 2850;

    if (projectType === 'Commercial') ratePerSqFt += 300;
    if (projectType === 'Industrial Shed') ratePerSqFt = Math.round(ratePerSqFt * 0.75);

    const totalEstimate = builtUpArea * ratePerSqFt;

    // Realistic cost component breakdowns
    const breakdown = {
      steel: Math.round(totalEstimate * 0.24), // 24% Steel & Rebar
      cement: Math.round(totalEstimate * 0.16), // 16% Cement
      sandAndAggregates: Math.round(totalEstimate * 0.12), // 12%
      brickworkAndFinishing: Math.round(totalEstimate * 0.18), // 18% Tiles, Paint, Plaster
      laborAndSupervision: Math.round(totalEstimate * 0.20), // 20%
      mepAndFittings: Math.round(totalEstimate * 0.10) // 10% Plumbing, Electrical
    };

    // Estimated construction duration (months)
    const estimatedMonths = Math.max(4, Math.ceil(numFloors * 3.5 + (builtUpArea > 5000 ? 4 : 2)));

    res.json({
      success: true,
      data: {
        plotArea: area,
        floors: numFloors,
        builtUpArea,
        qualityGrade,
        projectType,
        ratePerSqFt,
        totalEstimate,
        breakdown,
        estimatedMonths
      }
    });
  } catch (error) {
    console.error('Construction calculation error:', error);
    res.status(500).json({ success: false, message: 'Calculation failed' });
  }
});

module.exports = router;
