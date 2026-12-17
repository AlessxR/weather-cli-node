# Weather CLI

A small command-line app that shows the current weather using the OpenWeatherMap API.

## Setup

Install dependencies:

```sh
npm install
```

Save your API key and a city:

```sh
node weather.js -t YOUR_API_KEY
node weather.js -s London
```

Show the weather or help:

```sh
node weather.js
node weather.js -h
```

You can also provide `TOKEN` and `CITY` as environment variables instead of saving them.

## Project files

- `weather.js` — CLI entry point and command handling.
- `helpers/args.js` — parses command-line options.
- `services/api.service.js` — requests weather data and selects an icon.
- `services/log.service.js` — prints help, errors, and weather.
- `services/storage.service.js` — saves the API key and city in `weather-data.json` in your home directory.
- `package.json` — project metadata and dependencies.
