const mongoose = require('mongoose');
const dbHandler = require('./db_handler');

// Configure test timeouts
jest.setTimeout(30000);

describe('Database Connection', () => {
    
    test('should connect to the test database successfully', async () => {
        // We import the real connection logic but dbHandler manages the state for us in tests
        await dbHandler.connect();
        
        // Check mongoose connection state
        // 0: disconnected, 1: connected, 2: connecting, 3: disconnecting
        expect(mongoose.connection.readyState).toBe(1);
        
        // Verify database name to ensure we are not using production DB
        expect(mongoose.connection.db.databaseName).toBe('devsync_test');
        
        await dbHandler.close();
    });

    test('should fail clearly if connection is closed', async () => {
        // Ensure connection is closed
        if (mongoose.connection.readyState !== 0) {
            await dbHandler.close();
        }
        
        expect(mongoose.connection.readyState).toBe(0);
    });
});
