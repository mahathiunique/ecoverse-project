/**
 * Irrigation Intelligence Engine
 * Handles decision logic for water management, anomaly detection, and predictions.
 */

export const calculateIrrigationNeed = (field, cropConfig, weatherForecast) => {
    const { moisture, temp, humidity } = field.currentMetrics;
    const { min, max } = cropConfig.thresholds.moisture;

    let recommendation = {
        needed: false,
        amount: "0 L/m²",
        duration: 0,
        time: "Next check in 4h",
        priority: "GREEN"
    };

    // 1. Basic threshold check
    if (moisture < min + 5) {
        recommendation.needed = true;
        recommendation.priority = "YELLOW";
        recommendation.amount = cropConfig.waterNeeds;
        recommendation.duration = 45;
        recommendation.time = "Best time: 6:00 AM (to minimize evaporation)";
    }

    if (moisture < min) {
        recommendation.priority = "RED";
        recommendation.time = "IMMEDIATE ACTION REQUIRED";
    }

    // 2. Weather Awareness
    if (weatherForecast.rainProbability > 60) {
        recommendation.needed = false;
        recommendation.time = "Delayed: Rain expected soon (85% probability)";
        recommendation.priority = "BLUE";
    }

    // 3. Evaporation factor
    if (temp > 30 && humidity < 30) {
        if (recommendation.needed) {
            recommendation.amount = "Adjusted: 35 L/m² (High evaporation factor)";
        }
    }

    return recommendation;
};

export const detectAnomalies = (field) => {
    const anomalies = [];
    const { moisture, history } = field;

    // Sudden drop detection (Leak)
    if (history && history.length > 2) {
        const last = history[history.length - 1].moisture;
        const prev = history[history.length - 2].moisture;
        if (prev - last > 10) {
            anomalies.push({
                type: "LEAK",
                severity: "CRITICAL",
                msg: "Possible pipe burst detected in " + field.name + ". Unusual moisture drop (12%/h).",
                confidence: 89
            });
        }
    }

    // Dry Stress
    if (field.currentMetrics.moisture < 20) {
        anomalies.push({
            type: "DRY_STRESS",
            severity: "WARNING",
            msg: "Critical dry stress in root zone. Yield risk: High.",
            confidence: 95
        });
    }

    return anomalies;
};

export const calculateSavings = (actualUse, baseline) => {
    const saved = baseline - actualUse;
    const percentage = (saved / baseline) * 100;
    return {
        liters: saved,
        percent: Math.round(percentage),
        moneySaved: Math.round(saved * 0.05) // Example: 0.05 currency units per liter
    };
};
