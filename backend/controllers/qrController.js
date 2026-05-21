const QRCode = require('qrcode');

exports.generateQR = async (req, res) => {
  try {
    const { url } = req.query;
    const targetUrl = url || `${process.env.CLIENT_URL || 'http://localhost:3000'}?view=menu`;
    const qrDataUrl = await QRCode.toDataURL(targetUrl, {
      width: 300,
      margin: 2,
      color: { dark: '#1a1410', light: '#f5ede4' }
    });
    res.json({ success: true, qr: qrDataUrl, url: targetUrl });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
