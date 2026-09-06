// =====================================
// Offerwall Service
// Handles all third-party offerwall logic
// =====================================

class OfferwallService {
  /**
   * Calculate coin value
   */
  static calculateCoins(amount) {
    return Number(amount) || 0;
  }

  /**
   * Convert Coin → USD
   * 1000 Coins = 1 USD
   */
  static coinsToUSD(coins) {
    return Number((coins / 1000).toFixed(2));
  }

  /**
   * Validate callback payload
   */
  static validateCallback(data) {
    if (!data.userId) return false;
    if (!data.coins) return false;

    return true;
  }
}

module.exports = OfferwallService;