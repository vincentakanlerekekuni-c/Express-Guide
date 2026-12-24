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
const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

const vpns = [
  { name: 'ExpressVPN', logo: 'https://logo.clearbit.com/expressvpn.com', color: '#da3940' },
  { name: 'NordVPN', logo: 'https://logo.clearbit.com/nordvpn.com', color: '#4687ff' },
  { name: 'Surfshark', logo: 'https://logo.clearbit.com/surfshark.com', color: '#1780f8' }
];

app.get('/', (req, res) => {
  let cards = '';
  vpns.forEach(vpn => {
    cards += `
    <div class="card">
      <img src="${vpn.logo}" alt="${vpn.name}">
      <h2>${vpn.name}</h2>
      <div class="plan">Daily <b>GHS 70</b></div>
      <div class="plan">Weekly <b>GHS 100</b></div>
      <div class="plan">Monthly <b>GHS 150</b></div>
      <a class="buy" style="background:${vpn.color}" href="#">Buy Now</a>
    </div>`;
  });

  res.send(`
  <html>
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>VPN Shop</title>
    <style>
      body{font-family:Arial,sans-serif;background:#0f172a;color:white;text-align:center;padding:20px}
      .shop{display:flex;flex-wrap:wrap;gap:20px;justify-content:center}
      .card{background:white;color:#111;width:260px;padding:25px;border-radius:16px}
      .card img{width:90px;height:90px;object-fit:contain}
      .plan{display:flex;justify-content:space-between;padding:12px;border-bottom:1px solid #eee}
      .buy{display:block;color:white;text-decoration:none;padding:14px;border-radius:10px;margin-top:18px;font-weight:bold}
    </style>
  </head>
  <body>
    <h1>VPN Shop</h1>
    <p>Choose your VPN</p>
    <div class="shop">${cards}</div>
  </body>
  </html>`);
});

app.listen(port, () => console.log('Server running on port ' + port));
