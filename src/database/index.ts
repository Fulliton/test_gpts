import { Sequelize, DataTypes } from 'sequelize';

export const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './database.sqlite',
    logging: false
});

export const User = sequelize.define('User', {
    username: DataTypes.STRING,
});

export const initDB = async () => {
    await sequelize.sync(); // Создает таблицы, если их нет
};