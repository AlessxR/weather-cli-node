import chalk from "chalk";
import dedent from "dedent-js";

const printError = (error) => {
    console.error(chalk.bgRed("Error") + " " + error);
};

const printSuccess = (message) => {
    console.error(chalk.bgGreen("Success") + " " + message);
};

const printHelp = () => {
    console.log(
        dedent(`
            ${chalk.bgCyan("WEATHER CLI")}
            Run without options to show the weather
            -s [CITY]    Set the city
            -h           Show this help
            -t [API_KEY] Save the API key
        `),
    );
};

const printWeather = (res, icon) => {
    console.log(
        dedent(`
            ${chalk.bgYellow("  WEATHER  ")} Weather in ${res.name}
            ${icon} ${res.weather[0].description}
            Temperature: ${res.main.temp}°C (feels like ${res.main.feels_like}°C)
            Humidity: ${res.main.humidity}%
            Wind speed: ${res.wind.speed} m/s
        `),
    );
};

export { printError, printSuccess, printHelp, printWeather };
