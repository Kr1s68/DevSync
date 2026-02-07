const mongoose = require('mongoose');


let mongoServer;

const connect = async () => {
    // For this assignment, we use a local test database instead of in-memory to keep it simple
    // and consistent with the environment without adding more heavy dependencies if possible.
    // However, best practice is MongoMemoryServer or a dedicated test DB container.
    // Given the constraints "simple and minimal", we'll use a dedicated local DB.
    
    // Actually, let's try to use the existing mongoose connection but point to a test DB.
    const TEST_DB_URI = process.env.TEST_MONGODB_URI || 'mongodb://localhost:27017/devsync_test';
    
    if (mongoose.connection.readyState === 0) {
        await mongoose.connect(TEST_DB_URI);
    }
};

const close = async () => {
    await mongoose.connection.dropDatabase();
    await mongoose.connection.close();
};

const clear = async () => {
    const collections = mongoose.connection.collections;
    for (const key in collections) {
        const collection = collections[key];
        await collection.deleteMany();
    }
};

module.exports = { connect, close, clear };
