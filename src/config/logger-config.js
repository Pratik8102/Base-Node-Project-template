const winston = require('winston');
const util = require('util');
const { createLogger, format } = winston;
const { combine, timestamp, printf } = format;

// ...existing code...
const customFormat = printf((info) => {
    const { timestamp, level, message, ...rest } = info;
    const meta = Object.keys(rest).length ? ' : ' + util.inspect(rest, { depth: null, colors: false }) : '';
    return `${timestamp} : ${level}: ${message}${meta}`;
});

const logger = createLogger({
    level: 'info',
    format: combine(
        timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
        customFormat
    ),
    transports: [
        new winston.transports.Console(),
        new winston.transports.File({ filename: 'combined.log' })
    ]
});

module.exports = logger;
// ...existing code...