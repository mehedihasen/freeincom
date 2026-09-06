const mongoose = require("mongoose");

const connectDB = async () => {
  try {

    console.log("==================================");
    console.log("MONGO_URI:", process.env.MONGO_URI);

    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log("==================================");
    console.log("✅ MongoDB Connected");
    console.log("Host     :", conn.connection.host);
    console.log("Database :", conn.connection.name);
    console.log("ReadyState:", conn.connection.readyState);
    console.log("==================================");

  } catch (error) {

    console.error("❌ MongoDB Connection Error");
    console.error(error.message);

    process.exit(1);
  }
};

module.exports = connectDB;