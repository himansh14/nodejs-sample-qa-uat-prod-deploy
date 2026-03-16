const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Hello Team from PROD EKS Setup 🚀');
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
