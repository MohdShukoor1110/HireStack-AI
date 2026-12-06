import app from "./app.js";
import connectDB from "./config/DataBase.js";
import config from './config/Config.js'

const startServer = async () => {
  try {
    await connectDB();

    app.listen(config.PORT, "0.0.0.0", () => {
      console.log(`Server running on port ${config.PORT}, http://localhost:${config.PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
};

startServer();