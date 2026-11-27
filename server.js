const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static(__dirname));

// Compass
mongoose.connect('mongodb://127.0.0.1:27017/portfolioDB')
  .then(() => console.log('✅ MongoDB Connected!'))
  .catch(err => console.log(err));

const contactSchema = new mongoose.Schema({
  name: String,
  email: String,
  message: String
}, {
  collection: 'cont'
});
const Contact = mongoose.model('Contact', contactSchema);

//post
app.post('/api/contact', async (req, res) => {
  try {
    console.log('📩 Contact form received:', req.body);
    const newContact = new Contact(req.body);
    const saved = await newContact.save();
    console.log('✅ Saved contact:', saved);
    res.status(200).send({ message: 'Saved!', saved });
  } catch (err) {
    console.error('🚨 Error saving contact:', err);
    res.status(500).send({ message: 'Failed to save', error: err.message || err });
  }
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(5000, () => console.log('🚀 Server at http://localhost:5000'));
