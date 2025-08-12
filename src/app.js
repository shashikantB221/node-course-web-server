const getWeather = require('../utils/weather');
const { renderWeatherHTML, renderError } = require('../helper/helper');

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

