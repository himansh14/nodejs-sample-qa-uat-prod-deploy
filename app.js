const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Hello from QA Team EKS Setup 17th March 2026 Lets Go 🚀');
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
