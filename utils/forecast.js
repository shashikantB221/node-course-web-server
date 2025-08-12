const { get } = require('http');
const request = require('request');

const getByLatLon = (lat, lon, callback) =>
{
    const url = `http://api.weatherstack.com/current?access_key=d77feaf06626f220e277829bf3e8e950&query=${lat},${lon}`;
    request({ url: url, json: true }, (error, response) =>
    {
        if (error)
        {
            callback('Error fetching weather data', error);
        }
        else
        {
            const data = response.body;
            if (data.current)
            {
                callback(null, {
                    location: data.location.name,
                    temperature: data.current.temperature,
                    weatherDescription: data.current.weather_descriptions[0],
                    weatherIcon: data.current.weather_icons[0]
                });
            }
            else
            {
                callback(`Error fetching weather data: ${data.error.info}`, null);
            }
        }
    });
}
module.exports = getByLatLon;