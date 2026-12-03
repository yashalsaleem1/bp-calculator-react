const RISK = {
  "High Blood Pressure": "High Risk",
  "Pre-High Blood Pressure": "Elevated Risk",
  "Ideal Blood Pressure": "Healthy",
};

export const getRiskLevel = (category) => RISK[category] ?? "Low Risk";
