// server.js
import "./config/env.js"; // Load env variables before anything else

import "./config/db.js"; // DB reads process.env AFTER dotenv
import app from "./app.js"; // Express app with routes and middlewares

const PORT = process.env.PORT || 5000; // Default to 5000 if PORT not set

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`); 
});
