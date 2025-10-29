# @types/loggernaut

TypeScript definitions for [loggernaut](https://www.npmjs.com/package/loggernaut).

## Installation
```bash
npm install --save-dev @types/loggernaut
```

## Requirements
* TypeScript: 4.5 or higher
* Original Package: Make sure you have loggernaut installed
* Node.js: The original package is designed for Node.js environments

```bash
# Install both the package and its types
npm install loggernaut
npm install --save-dev @types/loggernaut
```

## Quick Start

### Using the Default Logger
```typescript
import logger from 'loggernaut';

// Basic logging
logger.info('Application started');
logger.debug('Debug information');
logger.warn('Warning message');
logger.error('Error occurred');
logger.trace('Trace information');

// Logging different data types
logger.info({ user: 'john', action: 'login', timestamp: new Date() });
logger.error(new Error('Database connection failed'));
logger.debug(['item1', 'item2', 'item3']);
```

### Creating Custom Logger Instances
```typescript
import { Loggernaut } from 'loggernaut';

// Custom configuration
const apiLogger = new Loggernaut({
    dwarf: false,
    prefix: true,
    customPrefix: 'API',
    dateTimeFormat: 'HH:mm:ss',
    dateTime: true
});

const dbLogger = new Loggernaut({
    dwarf: true,
    customPrefix: 'DATABASE',
    dateTime: false
});

apiLogger.info('API request received');
dbLogger.debug('Database query executed');
```

### Configuration Options

| Option | Type | Default | Description |
| --- | ---: | --- | --- |
| dwarf | boolean | false | Enable compact output mode without colors |
| prefix | boolean | true | Show/hide prefix in log messages |
| customPrefix | string | "LOGGERNAUT" | Custom text for log prefixes |
| dateTimeFormat | string | "DD-MM-YYYY HH:mm:ss" | DateTime formatting pattern |
| dateTime | boolean | true | Enable/disable timestamps in logs |

### DateTime Format Patterns
* YYYY - 4-digit year (2024)
* MM - 2-digit month (01-12)
* DD - 2-digit day (01-31)
* HH - 2-digit hour (00-23)
* mm - 2-digit minutes (00-59)
* ss - 2-digit seconds (00-59)

Example formats:

* "YYYY-MM-DD HH:mm:ss" → "2024-01-15 14:30:25"
* "DD/MM/YYYY HH:mm" → "15/01/2024 14:30"
* "HH:mm:ss" → "14:30:25"

## API Reference

### Loggernaut Class

#### Constructor
```typescript
new Loggernaut(config?: LoggernautConfig)
```
Creates a new logger instance with optional configuration.

#### Methods

* log(message: any) - Default log level
* info(message: any) - Informational messages
* debug(message: any) - Debug information
* warn(message: any) - Warning messages
* error(message: any) - Error messages
* trace(message: any) - Trace-level information

### Default Instance

The package exports a default Loggernaut instance that you can use immediately:
```typescript
import logger from 'loggernaut';
```

###Examples

#### Basic Application Logger
```typescript
import logger from 'loggernaut';

class Application {
    start() {
        logger.info('Starting application...');
        
        try {
            // Application logic
            logger.debug('Initializing modules');
            logger.info('Application started successfully');
        } catch (error) {
            logger.error('Failed to start application:', error);
        }
    }
}
```

#### Multiple Logger Instances
```typescript
import { Loggernaut } from 'loggernaut';

// Different loggers for different components
const httpLogger = new Loggernaut({
    customPrefix: 'HTTP',
    dateTimeFormat: 'HH:mm:ss'
});

const databaseLogger = new Loggernaut({
    customPrefix: 'DB',
    dwarf: true
});

const authLogger = new Loggernaut({
    customPrefix: 'AUTH',
    dateTimeFormat: 'YYYY-MM-DD HH:mm:ss'
});

httpLogger.info('GET /api/users 200');
databaseLogger.debug('Query: SELECT * FROM users');
authLogger.warn('Failed login attempt');
```

#### Production vs Development Configuration
```typescript
import { Loggernaut } from 'loggernaut';

const isProduction = process.env.NODE_ENV === 'production';

const logger = new Loggernaut({
    dwarf: isProduction, // Compact logs in production
    dateTime: !isProduction, // No timestamps in production for performance
    prefix: true,
    customPrefix: isProduction ? 'APP' : 'DEV-APP'
});
```

### TypeScript Configuration

Make sure your tsconfig.json includes the type definitions:
```json
{
  "compilerOptions": {
    "module": "commonjs",
    "target": "es6",
    "strict": true,
    "esModuleInterop": true
  }
}
```

### Testing Your Types

Create a test file to verify the types work correctly:
```typescript
// test.ts
import logger, { Loggernaut, LoggernautConfig } from 'loggernaut';

// Test default instance
logger.info('Test message');

// Test configuration type safety
const config: LoggernautConfig = {
    dwarf: true,
    customPrefix: 'TEST'
};

const customLogger = new Loggernaut(config);
customLogger.debug('Custom logger works!');
```
Run the TypeScript compiler to check for errors:
```bash
npx tsc --noEmit test.ts
```

### Contributing

You'e welcome contributions! Please feel free to submit issues and pull requests.

1. Fork the repository
2. Create a feature branch (git checkout -b feature/improvement)
3. Commit your changes (git commit -am 'Add new feature')
4. Push to the branch (git push origin feature/improvement)
5. Create a Pull Request

### Support

📖 [Documentation](https://github.com/your-username/loggernaut#readme)

🐛 [Report Issues](https://github.com/your-username/types-loggernaut/issues)

💡 [Request Features](https://github.com/your-username/types-loggernaut/issues)

### License

This project is licensed under the MIT License - see the [LICENSE](https://license/) file for details.

### Related Links

[Original loggernaut package](https://www.npmjs.com/package/loggernaut)

[GitHub Repository](https://github.com/your-username/types-loggernaut)

[TypeScript Documentation](https://www.typescriptlang.org/)

Note: This is a type definition package. The actual functionality is provided by the loggernaut package.