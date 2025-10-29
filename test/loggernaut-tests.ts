import logger, { Loggernaut, LoggernautConfig } from 'loggernaut';

// Test default instance
logger.info('Test info message');
logger.debug('Test debug message');
logger.warn('Test warn message');
logger.error('Test error message');
logger.trace('Test trace message');
logger.log('Test log message');

// Test with objects
logger.info({ user: 'john', action: 'login' });
logger.error(new Error('Test error'));

// Test custom configuration
const config: LoggernautConfig = {
    dwarf: false,
    prefix: true,
    customPrefix: 'TEST-APP',
    dateTimeFormat: 'YYYY-MM-DD HH:mm:ss',
    dateTime: true
};

const customLogger = new Loggernaut(config);
customLogger.info('Custom logger test');

// Test partial configuration
const minimalConfig: LoggernautConfig = {
    dwarf: true
};

const minimalLogger = new Loggernaut(minimalConfig);
minimalLogger.debug('Minimal config test');

// Test edge cases
logger.info(123);
logger.info(null);
logger.info(undefined);
logger.info([1, 2, 3]);
logger.info({ nested: { object: true } });