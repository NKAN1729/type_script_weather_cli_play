import axios from 'axios';
import { Command } from 'commander';
import chalk from 'chalk';

// 1. Define the "Shape" of the data
interface WeatherData {
    main: {
        temp: number;
        humidity: number;
    };
    weather: { description: string }[];
    name: string;
}

const program = new Command();

program
    .version('1.0.0')
    .description('A CLI to check the weather')
    .argument('<city>', 'City name to check')
    .action(async (city: string) => {
        try {
            // Using the key injected by Node's --env-file flag
            const API_KEY = process.env.WEATHER_API_KEY;

            if (!API_KEY) {
                console.error(chalk.red('❌ Error: WEATHER_API_KEY is not defined in your environment.'));
                return;
            }

            const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;

            const response = await axios.get<WeatherData>(url);
            const { main, weather, name } = response.data;

            console.log(chalk.blue.bold(`\nWeather in ${name}:`));
            console.log(`🌡️  Temperature: ${main.temp}°C`);
            console.log(`☁️  Conditions: ${weather[0]?.description ?? 'No description available'}`);
            console.log(`💧 Humidity: ${main.humidity}%\n`);

        } catch (error: any) {
            if (error.response) {
                console.error(chalk.red(`❌ API Error: ${error.response.status} - ${error.response.data.message}`));
            } else {
                console.error(chalk.red('❌ Network Error: Could not reach the weather service.'));
            }
        } // <--- This was the missing brace!
    });

program.parse(process.argv);