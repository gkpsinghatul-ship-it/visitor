export const visitorLocators = {
  dashboard: {
    welcomeHeading: "//h3[contains(text(),'Welcome back')]",
    tripsMenu: "//span[normalize-space()='Trips']",
    gatePassText: 'GatePass',
    vehicleGatePassHeading:
      "//h4[normalize-space()='VEHICLE-GATEPASS']",
  },
  visitorDashboard: {
    visitorPassButton:
      "//button[normalize-space()='Visitor Pass']",
    addVisitorPassButton:
      "//button[normalize-space()='Add Visitor Pass']",
  },
  createVisitorPass: {
    createVisitorPassHeading:
      "//span[normalize-space()='Create New Visitor Pass']",
  },
};
