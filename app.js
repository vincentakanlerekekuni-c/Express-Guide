const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <title>My VPN Business</title>
      <style>
        body { font-family: Arial; text-align: center; padding: 40px 20px; background: #0f172a; color: white; }
        h1 { color: #38bdf8; }
        .box { background: #1e293b; padding: 20px; margin: 20px auto; max-width: 400px; border-radius: 12px; }
        a { display: inline-block; background: #22c55e; color: white; padding: 14px 24px; border-radius: 8px; text-decoration: none; font-weight: bold; }
      </style>
    </head>
    <body>
      <h1>Welcome to My VPN Business</h1>
      <p>Fast and affordable VPN data for everyone.</p>
      <div class="box">
        <h2>Our Plans</h2>
        <p>Daily Plan - GHS 70</p>
        <p>Weekly Plan - GHS 100</p>
        <p>Monthly Plan - GHS 150</p>
      </div>
      <a href="https://wa.me/">Chat on WhatsApp to Buy</a>
    </body>
    </html>
  `);
});

app.listen(PORT, () => console.log('Server running on ' + PORT));
