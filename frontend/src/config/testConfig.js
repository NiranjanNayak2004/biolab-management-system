export const testSections = [
  {
    title: "HAEMATOLOGY",
    tests: [
      { name: "Hb", key: "hemoglobin", min: 13, max: 18, unit: "g/dl" },
      { name: "TLC", key: "wbc", min: 4000, max: 10000, unit: "cells/cumm" },
      { name: "RBC Count", key: "rbc", min: 4, max: 6, unit: "mill/cumm" },
      { name: "Platelets", key: "platelets", min: 150000, max: 450000, unit: "cells/cumm" }
    ]
  },
  {
    title: "BLOOD SUGAR TEST",
    tests: [
      { name: "Blood Sugar", key: "blood_sugar", min: 80, max: 120, unit: "mg/dl" }
    ]
  },
  {
    title: "LIPID PROFILE",
    tests: [
      { name: "Cholesterol", key: "cholesterol", min: 130, max: 200, unit: "mg/dl" }
    ]
  }
];
