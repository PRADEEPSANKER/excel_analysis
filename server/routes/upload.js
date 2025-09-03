const express = require('express');
const router = express.Router();
const multer = require('multer');
const xlsx = require('xlsx');
const auth = require('../middleware/auth');
const Upload = require('../models/Upload');

const storage = multer.memoryStorage();
const upload = multer({ storage });

// Upload and parse Excel
router.post('/', auth, upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ msg: 'No file uploaded' });
    const workbook = xlsx.read(req.file.buffer, { type: 'buffer' });
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];
    const json = xlsx.utils.sheet_to_json(sheet, { defval: null });
    const headers = xlsx.utils.sheet_to_json(sheet, { header:1 })[0] || [];
    const uploadDoc = new Upload({
      user: req.user.id,
      originalName: req.file.originalname,
      headers,
      rowsCount: json.length,
      parsedData: json
    });
    await uploadDoc.save();
    res.json({ upload: uploadDoc });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Error parsing file' });
  }
});

// Get user's uploads
router.get('/', auth, async (req, res) => {
  try {
    const uploads = await Upload.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json({ uploads });
  } catch (err) {
    console.error(err); res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;
