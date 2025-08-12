const request = require('request');

/* 
http://api.weatherstack.com/current
    ? access_key = d77feaf06626f220e277829bf3e8e950
    & query = New York
 */

const getWeather = (location, callback) => {
    const API_KEY = 'd77feaf06626f220e277829bf3e8e950';
    const url = `http://api.weatherstack.com/current?access_key=${API_KEY}&query=${encodeURIComponent(location)}`;
    request({ url: url, json: true }, (error, response) => {
        if (error) {
            callback('Error fetching weather data', error);
        }
        else {
            const data = response.body;
            if (data.current) {
                callback(null, {
                    location: data.location.name,
                    temperature: data.current.temperature,
                    weatherDescription: data.current.weather_descriptions[0],
                    weatherIcon: data.current.weather_icons[0]
                });
            }
            else {
                callback(`Error fetching weather data: ${data.error.info}`, null);
            }
        }
    });
};

module.exports = getWeather;