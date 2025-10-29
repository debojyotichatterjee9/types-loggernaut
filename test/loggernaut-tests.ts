import defaultLoggernaut, { Loggernaut, LoggernautConfig } from 'loggernaut';

// Test 1: Default instance functionality
console.log('=== Testing Default Instance ===');
defaultLoggernaut.info('Info message with default 81');
defaultLoggernaut.debug('Debug message with default logger');
defaultLoggernaut.warn('Warning message with default logger');
defaultLoggernaut.error('Error message with default logger');
defaultLoggernaut.trace('Trace message with default logger');
defaultLoggernaut.log('Generic log message');

// Test 2: Different data types
console.log('\n=== Testing Different Data Types ===');
defaultLoggernaut.info('String message');
defaultLoggernaut.info(42);
defaultLoggernaut.info(true);
defaultLoggernaut.info(null);
defaultLoggernaut.info(undefined);
defaultLoggernaut.info([1, 2, 3]);
defaultLoggernaut.info({ key: 'value', number: 123 });
defaultLoggernaut.info(new Date());
defaultLoggernaut.info(new Error('Test error'));

// Test 3: Custom logger instances
console.log('\n=== Testing Custom Logger Instances ===');

const config1: LoggernautConfig = {
    dwarf: false,
    prefix: true,
    customPrefix: 'CUSTOM-APP',
    dateTimeFormat: 'HH:mm:ss',
    dateTime: true
};

const config2: LoggernautConfig = {
    dwarf: true,
    prefix: true,
    customPrefix: 'DWARF-APP',
    dateTime: false
};

const customLogger1 = new Loggernaut(config1);
const customLogger2 = new Loggernaut(config2);

customLogger1.info('Custom logger with timestamp');
customLogger2.debug('Dwarf mode logger - compact output');

// Test 4: Edge cases and type safety
console.log('\n=== Testing Edge Cases ===');

// Partial configuration
const minimalConfig: LoggernautConfig = {
    dwarf: true
    // Other properties use defaults
};

const minimalLogger = new Loggernaut(minimalConfig);
minimalLogger.info('Minimal configuration test');

// Test 5: Method chaining and multiple calls
console.log('\n=== Testing Multiple Calls ===');
for (let i = 0; i < 3; i++) {
    defaultLoggernaut.info(`Iteration ${i + 1}`);
}

// Test 6: Complex objects
console.log('\n=== Testing Complex Objects ===');
const complexObject = {
    user: {
        id: 123,
        name: 'John Doe',
        email: 'john@example.com'
    },
    actions: ['login', 'view', 'logout'],
    metadata: {
        timestamp: new Date(),
        version: '1.0.0'
    }
};

defaultLoggernaut.debug(complexObject);
defaultLoggernaut.error({
    error: new Error('Database connection failed'),
    query: 'SELECT * FROM users',
    timestamp: new Date()
});

console.log('\n=== All Tests Completed Successfully! ===');