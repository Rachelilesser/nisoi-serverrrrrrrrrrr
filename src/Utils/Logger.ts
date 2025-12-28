import winston from "winston";
import path from "path";

const today = new Date().toISOString().split("T")[0];//2025-04-06T12:34:56:876
const logFileName = path.join("logs", `app-${today}.log`);///logs/app-2025-04-06.log

export const logger = winston.createLogger({
  level: 'debug',
  format: winston.format.combine(
    winston.format.timestamp({ format: 'DD.MM.YY HH:mm:ss' }),
    winston.format.printf(({ timestamp, level, message }) => {
      return `[${timestamp}] ${level.toUpperCase()}: ${message}`;
    })
  ),
  
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: 'logs/errors.log', level: 'error' }),
    new winston.transports.File({ filename: logFileName }),//logs/app.log
  ],
});

