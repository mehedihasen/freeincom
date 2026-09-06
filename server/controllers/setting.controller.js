// ===============================================
// FREEINCOM SITE SETTING CONTROLLER
// Production Ready
// ===============================================

const settingService = require("../services/setting.service");

// ===============================================
// Get Settings
// ===============================================

const getSettings = async (req, res) => {

  try {

    const settings =
      await settingService.getSettings();

    return res.json({

      success: true,

      settings,

    });

  } catch (error) {

    return res.status(500).json({

      success: false,

      message: error.message,

    });

  }

};

// ===============================================
// Update Settings
// ===============================================

const updateSettings = async (req, res) => {

  try {

    const settings =
      await settingService.updateSettings(
        req.body
      );

    return res.json({

      success: true,

      message: "Settings updated successfully.",

      settings,

    });

  } catch (error) {

    return res.status(500).json({

      success: false,

      message: error.message,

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

    return res.status(500).json({

      success: false,

      message: error.message,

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

    return res.status(500).json({

      success: false,

      message: error.message,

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

    return res.status(500).json({

      success: false,

      message: error.message,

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

    return res.status(500).json({

      success: false,

      message: error.message,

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