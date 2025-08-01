import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

// CORS configuration
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));

// Body parser middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Booking endpoint
app.post('/api/book', async (req, res) => {
  const { name, email, phone, date, time, service, message, year, make, model, engine } = req.body;

  if (!name || !email || !phone || !date || !time || !service || !year || !make || !model) {
    return res.status(400).json({ 
      success: false, 
      error: 'Missing required fields' 
    });
  }

  try {
    // For now, just log the booking and return success
    console.log('Booking received:', {
      name,
      email,
      phone,
      date,
      time,
      service,
      message,
      vehicle: { year, make, model, engine }
    });

    res.json({ 
      success: true,
      message: 'Booking received successfully'
    });
  } catch (error) {
    console.error('Error processing booking:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Failed to process booking',
      details: error.message 
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    error: 'Internal Server Error'
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});