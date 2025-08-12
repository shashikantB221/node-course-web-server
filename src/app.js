const getWeather = require('../utils/weather');

const express = require('express')
const app = express()

app.get('/weather', (req, res) => {
    const location = req.query.location || 'New York';
    getWeather(location, (error, data) => {
        if (error) {
            return res.status(500).send(renderError('Error fetching weather data'));
        }
        if (!data) {
            return res.status(404).send(renderError('No weather data available'));
        }
        res.send(renderWeatherHTML(data));
    });
});

app.listen(3001, () => {
    console.log('Server is running on port 3001');
});

// helper to create the full HTML weather card
function renderWeatherHTML(data) {
    const icon = data.weatherIcon ? `<img class="icon" src="${escapeHtml(data.weatherIcon)}" alt="Weather icon">` : '';
    const temp = (typeof data.temperature === 'number') ? `${Math.round(data.temperature)}°C` : escapeHtml(String(data.temperature || 'N/A'));

    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Weather for ${escapeHtml(data.location)}</title>
<style>
  :root {
    --card-bg: rgba(255,255,255,0.9);
    --accent: linear-gradient(90deg,#4facfe,#00f2fe);
    --muted: #6b7280;
    --glass: rgba(255,255,255,0.6);
  }
  html,body { height:100%; margin:0; font-family: Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial; background: linear-gradient(180deg,#e6f0ff 0%, #f9fbff 100%); }
  .wrap { min-height:100vh; display:flex; align-items:center; justify-content:center; padding:36px; box-sizing:border-box; }
  .card {
    width: 100%;
    max-width: 520px;
    border-radius: 14px;
    padding: 28px;
    box-shadow: 0 12px 30px rgba(16,24,40,0.08);
    background: linear-gradient(180deg, rgba(255,255,255,0.98), rgba(250,250,255,0.9));
    display:grid;
    grid-template-columns: 1fr auto;
    gap:18px;
    align-items:center;
  }
  .left {
    display:flex; flex-direction:column; gap:6px;
  }
  .location { font-size:18px; font-weight:600; color:#0f172a; }
  .desc { font-size:14px; color:var(--muted); margin-top:4px; }
  .temp {
    font-size:48px; font-weight:700; color:#0b2545; margin-top:6px;
    background: -webkit-linear-gradient(#1e3a8a, #0ea5a9);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  }
  .meta { margin-top:8px; color:var(--muted); font-size:13px; }
  .right { display:flex; align-items:center; justify-content:center; padding-left:6px; }
  .icon { width:96px; height:96px; object-fit:contain; filter: drop-shadow(0 6px 18px rgba(2,6,23,0.08)); }
  .small {
    font-size:12px; color:var(--muted); text-align:center; margin-top:8px;
  }

  @media (max-width:520px) {
    .card { grid-template-columns: 1fr; text-align:center; }
    .right { padding-left:0; }
  }
</style>
</head>
<body>
  <div class="wrap">
    <div class="card" role="region" aria-label="Weather card">
      <div class="left">
        <div class="location">${escapeHtml(data.location)}</div>
        <div class="desc">${escapeHtml(data.weatherDescription || '')}</div>
        <div class="temp">${temp}</div>
        <div class="meta">Feels like: ${escapeHtml(String(data.feelsLike ?? '—'))} • Humidity: ${escapeHtml(String(data.humidity ?? '—'))}</div>
        <div class="small">Data provided for demonstration purposes. Refresh to update.</div>
      </div>
      <div class="right">
        ${icon}
      </div>
    </div>
  </div>
</body>
</html>`;
}

// small helper to escape HTML special chars (prevents injection if values come from outside)
function escapeHtml(str) {
    return String(str).replace(/[&<>"'`=\/]/g, function (s) {
        return ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;',
            '/': '&#x2F;',
            '`': '&#x60;',
            '=': '&#x3D;'
        })[s];
    });
}

// helper to render an error page
function renderError(message) {
    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Weather — Error</title>
<style>
  body { font-family: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial; margin:0;
         display:flex; align-items:center; justify-content:center; height:100vh; background:linear-gradient(120deg,#ece9e6,#ffffff); }
  .card { max-width:480px; width:90%; padding:28px; border-radius:16px; box-shadow:0 8px 30px rgba(0,0,0,0.12);
         background: linear-gradient(180deg, rgba(255,255,255,0.9), rgba(250,250,250,0.85)); text-align:center; }
  .title { font-size:20px; margin-bottom:12px; color:#c0392b; }
  p { margin:0; color:#555; }
</style>
</head>
<body>
  <div class="card">
    <div class="title">Error</div>
    <p>${escapeHtml(message)}</p>
  </div>
</body>
</html>`;
}

