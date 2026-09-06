// ===============================================
// FREEINCOM SITE SETTING SERVICE
// Production Ready Business Logic
// ===============================================

const SiteSetting = require("../models/SiteSetting");

// ===============================================
// Get Site Settings
// ===============================================

const getSettings = async () => {

  let settings = await SiteSetting.findOne();

  if (!settings) {

    settings = await SiteSetting.create({});

  }

  return settings;

};

// ===============================================
// Update Site Settings
// ===============================================

const updateSettings = async (data) => {

  let settings = await SiteSetting.findOne();

  if (!settings) {

    settings = await SiteSetting.create({});

  }

  Object.keys(data).forEach((key) => {

    if (data[key] !== undefined) {

      settings[key] = data[key];

    }

  });

  await settings.save();

  return settings;

};

// ===============================================
// Toggle Maintenance Mode
// ===============================================

const toggleMaintenance = async () => {

  const settings = await getSettings();

  settings.maintenanceMode =
    !settings.maintenanceMode;

  await settings.save();

  return settings;

};

// ===============================================
// Toggle Registration
// ===============================================

const toggleRegistration = async () => {

  const settings = await getSettings();

  settings.registrationEnabled =
    !settings.registrationEnabled;

  await settings.save();

  return settings;

};

// ===============================================
// Toggle Withdraw
// ===============================================

const toggleWithdraw = async () => {

  const settings = await getSettings();

  settings.withdrawEnabled =
    !settings.withdrawEnabled;

  await settings.save();

  return settings;

};

// ===============================================
// Toggle Offerwall
// ===============================================

const toggleOfferwall = async () => {

  const settings = await getSettings();

  settings.offerwallEnabled =
    !settings.offerwallEnabled;

  await settings.save();

  return settings;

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