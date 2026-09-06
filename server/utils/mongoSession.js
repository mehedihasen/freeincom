// ===============================================
// FREEINCOM MONGODB SESSION
// ===============================================

const mongoose = require("mongoose");

const startMongoSession = async () => {
    const session = await mongoose.startSession();
    session.startTransaction();
    return session;
};

const commitSession = async (session) => {
    await session.commitTransaction();
    session.endSession();
};

const abortSession = async (session) => {
    await session.abortTransaction();
    session.endSession();
};

module.exports = {
    startMongoSession,
    commitSession,
    abortSession,
};