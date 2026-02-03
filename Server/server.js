import app from './app.js';

const PORT = 3030;

console.log('Starting server...');

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
