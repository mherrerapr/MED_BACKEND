// Load environment variables and start Express server.
require('dotenv').config();
const app = require('./src/index');
const PORT = process.env.PORT || 3000;

// Start server.
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

