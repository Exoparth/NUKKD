import dotenv from 'dotenv';

dotenv.config();

// Imported after dotenv so modules that read process.env at load time
// (Google sign-in, ImageKit) see the .env values.
const { default: connectDB } = await import('./config/db.js');
const { default: app } = await import('./app.js');

connectDB();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
