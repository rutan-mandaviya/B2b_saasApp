"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.databaseConfig = void 0;
const databaseConfig = (config) => ({
    dialect: 'mysql',
    host: config.get('DB_HOST'),
    port: config.get('DB_PORT'),
    username: config.get('DB_USER'),
    password: config.get('DB_PASS'),
    database: config.get('DB_NAME'),
    autoLoadModels: true,
    synchronize: true,
    sync: { alter: { drop: false } },
});
exports.databaseConfig = databaseConfig;
//# sourceMappingURL=db.config.js.map