// ===============================================
// FREEINCOM SITE SETTINGS MODEL
// Production Ready
// ===============================================

const mongoose = require("mongoose");

const siteSettingSchema = new mongoose.Schema(

{

  // ===========================================
  // General
  // ===========================================

  siteName: {
    type: String,
    default: "FreeIncom",
  },

  siteLogo: {
    type: String,
    default: "",
  },

  supportEmail: {
    type: String,
    default: "",
  },

  supportTelegram: {
    type: String,
    default: "",
  },

  // ===========================================
  // Wallet
  // ===========================================

  coinRate: {
    type: Number,
    default: 1000,
  },

  // ===========================================
  // Withdraw
  // ===========================================

  minimumWithdraw: {
    type: Number,
    default: 1000,
  },

  withdrawEnabled: {
    type: Boolean,
    default: true,
  },

  // ===========================================
  // Registration
  // ===========================================

  registrationEnabled: {
    type: Boolean,
    default: true,
  },

  loginEnabled: {
    type: Boolean,
    default: true,
  },

  // ===========================================
  // Offerwall
  // ===========================================

  callbackEnabled: {
    type: Boolean,
    default: true,
  },

  offerwallEnabled: {
    type: Boolean,
    default: true,
  },

  // ===========================================
  // Site
  // ===========================================

  maintenanceMode: {
    type: Boolean,
    default: false,
  },

  // ===========================================
  // Security
  // ===========================================

  maxLoginAttempts: {
    type: Number,
    default: 5,
  },

  sessionTimeout: {
    type: Number,
    default: 60,
  },

  isActive: {
    type: Boolean,
    default: true,
  },

},

{
  timestamps: true,
}

);

module.exports = mongoose.model(
  "SiteSetting",
  siteSettingSchema
);