const settingService = require("../services/setting.service");

// ===============================================
// Allowed Settings Fields
// ===============================================

const ALLOWED_FIELDS = [
  "siteName",
  "siteLogo",
  "supportEmail",
  "supportTelegram",
  "coinRate",
  "minimumWithdraw",
  "withdrawEnabled",
  "registrationEnabled",
  "loginEnabled",
  "callbackEnabled",
  "offerwallEnabled",
  "maintenanceMode",
  "maxLoginAttempts",
  "sessionTimeout",
];

// ===============================================
// Get Settings
// ===============================================

const getSettings = async (req, res) => {
  try {
    const settings = await settingService.getSettings();

    return res.json({
      success: true,
      settings,
    });
  } catch (error) {
    console.error("Get Settings Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to get settings.",
    });
  }
};

// ===============================================
// Update Settings
// ===============================================

const updateSettings = async (req, res) => {
  try {
    const body = req.body || {};

    if (
      typeof body !== "object" ||
      Array.isArray(body)
    ) {
      return res.status(400).json({
        success: false,
        message: "Settings data must be an object.",
      });
    }

    const providedFields = Object.keys(body);

    // Empty update is not allowed
    if (providedFields.length === 0) {
      return res.status(400).json({
        success: false,
        message: "At least one setting is required.",
      });
    }

    // Reject unknown fields
    const invalidFields = providedFields.filter(
      (field) => !ALLOWED_FIELDS.includes(field)
    );

    if (invalidFields.length > 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid setting field.",
        fields: invalidFields,
      });
    }

    const settings =
      await settingService.updateSettings(body);

    return res.json({
      success: true,
      message: "Settings updated successfully.",
      settings,
    });
  } catch (error) {
    console.error("Update Settings Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to update settings.",
    });
  }
};

// ===============================================
// Toggle Maintenance
// ===============================================

const toggleMaintenance = async (req, res) => {
  try {
    const settings =
      await settingService.toggleMaintenance();

    return res.json({
      success: true,
      message: "Maintenance mode updated.",
      settings,
    });
  } catch (error) {
    console.error("Toggle Maintenance Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to update maintenance setting.",
    });
  }
};

// ===============================================
// Toggle Registration
// ===============================================

const toggleRegistration = async (req, res) => {
  try {
    const settings =
      await settingService.toggleRegistration();

    return res.json({
      success: true,
      message: "Registration setting updated.",
      settings,
    });
  } catch (error) {
    console.error("Toggle Registration Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to update registration setting.",
    });
  }
};

// ===============================================
// Toggle Withdraw
// ===============================================

const toggleWithdraw = async (req, res) => {
  try {
    const settings =
      await settingService.toggleWithdraw();

    return res.json({
      success: true,
      message: "Withdraw setting updated.",
      settings,
    });
  } catch (error) {
    console.error("Toggle Withdraw Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to update withdraw setting.",
    });
  }
};

// ===============================================
// Toggle Offerwall
// ===============================================

const toggleOfferwall = async (req, res) => {
  try {
    const settings =
      await settingService.toggleOfferwall();

    return res.json({
      success: true,
      message: "Offerwall setting updated.",
      settings,
    });
  } catch (error) {
    console.error("Toggle Offerwall Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to update offerwall setting.",
    });
  }
};

// ===============================================
// Exports
// ===============================================

module.exports = {
  getSettings,
  updateSettings,
  toggleMaintenance,
  toggleRegistration,
  toggleWithdraw,
  toggleOfferwall,
};