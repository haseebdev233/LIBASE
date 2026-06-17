/* eslint-disable no-undef */
import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

const sequelize = new Sequelize(
  process.env.DB_NAME || 'libase',
  process.env.DB_USER || 'root',
  process.env.DB_PASS || '',
  {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    dialect: 'mysql',
    logging: false,
    pool: {
      max: 10,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
  }
);

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('✓ MySQL connected successfully');
    // Sync all models (creates tables if they don't exist)
    await sequelize.sync({ alter: true });
    console.log('✓ Database tables synced');
  } catch (error) {
    console.error('✗ MySQL connection error:', error.message);
    process.exit(1);
  }
};

export { sequelize };
export default connectDB;
