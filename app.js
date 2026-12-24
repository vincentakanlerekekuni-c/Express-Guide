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

  vpns.forEach((vpn) => {
    cards += `
      <div class="card">
        <img src="${vpn.logo}" alt="${vpn.name} logo">
        <h2>${vpn.name}</h2>
        <div class="plan"><span>Daily</span><b>GHS 70</b></div>
        <div class="plan"><span>Weekly</span><b>GHS 100</b></div>
        <div class="plan"><span>Monthly</span><b>GHS 150</b></div>
        <a class="buy" style="background:${vpn.color}" href="#">Buy Now</a>
      </div>
    `;
  });

  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <title>VPN Shop</title>
      <style>
        body { font-family: Arial, sans-serif; background: #0f172a; color: white; text-align: center; padding: 20px; margin: 0; }
        h1 { margin-bottom: 5px; }
        .shop { display: flex; flex-wrap: wrap; gap: 20px; justify-content: center; margin-top: 25px; }
        .card { background: white; color: #111; width: 260px; padding: 25px; border-radius: 16px; box-sizing: border-box; }
        .card img { width: 90px; height: 90px; object-fit: contain; }
        .plan { display: flex; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid #eeeeee; }
        .buy { display: block; color: white; text-decoration: none; padding: 14px; border-radius: 10px; margin-top: 18px; font-weight: bold; }
      </style>
    </head>
    <body>
      <h1>VPN Shop</h1>
      <p>Choose your VPN</p>
      <div class="shop">${cards}</div>
    </body>
    </html>
  `);
});

app.listen(port, () => {
  console.log('Server running on port ' + port);
});
