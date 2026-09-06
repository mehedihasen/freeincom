const adminLogService =
require("../services/adminLog.service");

const getLogs = async (req, res) => {

  try {

    const logs =
      await adminLogService.getLogs();

    return res.json({

      success: true,

      total: logs.length,

      logs,

    });

  } catch (error) {

    return res.status(500).json({

      success: false,

      message: error.message,

    });

  }

};

module.exports = {

  getLogs,

};