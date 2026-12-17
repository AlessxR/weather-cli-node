#!/usr/bin/env node

import { getArgs } from "./helpers/args.js";
import { getWeather, getIcon } from "./services/api.service.js";
import {
    printError,
    printHelp,
    printSuccess,
    printWeather,
} from "./services/log.service.js";
import {
    saveKeyValue,
    getKeyValue,
    TOKEN_DICTIONARY,
} from "./services/storage.service.js";

const saveToken = async (token) => {
    if (!token.length) {
        printError("API token was not provided.");
        return;
    }
    try {
        await saveKeyValue(TOKEN_DICTIONARY.token, token);
        printSuccess("Token is saved");
    } catch (e) {
        printError(e.message);
    }
};

const saveCity = async (city) => {
    if (!city.length) {
        printError("City was not provided.");
        return;
    }
    try {
        await saveKeyValue(TOKEN_DICTIONARY.city, city);
        printSuccess("City is saved");
    } catch (e) {
        printError(e.message);
    }
};

const getForecast = async () => {
    try {
        const city =
            process.env.CITY ?? (await getKeyValue(TOKEN_DICTIONARY.city));
        if (!city) {
            throw new Error("City is not set. Set it with -s [CITY].");
        }
        const weather = await getWeather(city);
        printWeather(weather, getIcon(weather.weather[0].icon));
    } catch (e) {
        if (e?.response?.status === 404) {
            printError("City not found. Check the city name and try again.");
        } else if (e?.response?.status === 401) {
            printError("Invalid API key. Check your API key and try again.");
        } else {
            printError(e.message);
        }
    }
};

const initCLI = () => {
    const args = getArgs(process.argv);

    if (args.h) {
        return printHelp();
    }
    if (args.s) {
        return saveCity(args.s);
    }
    if (args.t) {
        return saveToken(args.t);
    }
    return getForecast();
};

initCLI();
