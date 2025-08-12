// Weather Data Model

interface Location
{
    name: string;
    country: string;
    region: string;
    lat: string;
    lon: string;
    timezone_id: string;
    localtime: string;
    localtime_epoch: number;
    utc_offset: string;
}

interface Astro
{
    sunrise: string;
    sunset: string;
    moonrise: string;
    moonset: string;
    moon_phase: string;
    moon_illumination: number | string;
}

interface AirQuality
{
    co: string;
    no2: string;
    o3: string;
    so2: string;
    pm2_5: string;
    pm10: string;
    'us-epa-index': string;
    'gb-defra-index': string;
}

interface Current
{
    observation_time: string;
    temperature: number;
    weather_code: number;
    weather_icons: string[];
    weather_descriptions: string[];
    astro: Astro;
    air_quality: AirQuality;
    wind_speed: number;
    wind_degree: number;
    wind_dir: string;
    pressure: number;
    precip: number;
    humidity: number;
    cloudcover: number;
    feelslike: number;
    uv_index: number;
    visibility: number;
    is_day: string;
}

interface WeatherApiResponse
{
    location: Location;
    current: Current;
    error?: {
        code: number;
        type: string;
        info: string;
    };
}

class WeatherData
{
    public location: Location;
    public current: Current;

    constructor({ location, current }: WeatherApiResponse)
    {
        this.location = location;
        this.current = current;
    }
}

export default WeatherData;