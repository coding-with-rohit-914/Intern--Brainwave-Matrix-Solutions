const { Sequelize } = require('sequelize');
const dotenv = require('dotenv');

dotenv.config();

console.log('Database configuration:', {
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD ? '***' : 'not set'
});

const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        dialect: 'mysql',
        logging: process.env.NODE_ENV === 'development' ? console.log : false,
        pool: {
            max: 5,
            min: 0,
            acquire: 30000,
            idle: 10000
        },
        retry: {
            max: 3
        }
    }
);

const connectDB = async () => {
    try {
        console.log('Attempting to connect to MySQL...');
        await sequelize.authenticate();
        console.log('✅ MySQL Connected Successfully');

        console.log('Syncing database tables...');
        await sequelize.sync({ force: false, alter: true });
        console.log('✅ Database Synced Successfully');
    } catch (error) {
        console.error('❌ MySQL Connection Error:', error.message);
        console.error('Error details:', error);
        process.exit(1);
    }
};

module.exports = { sequelize, connectDB };