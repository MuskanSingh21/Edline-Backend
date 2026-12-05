import dotenv from "dotenv";
dotenv.config()

class Config {
    NODE_ENV: string | undefined;
    JWT_SECRET: string | undefined;
    MONGODB_URI: string | undefined;
    CORS_ORIGINS: string | undefined;
    constructor() {
        this.NODE_ENV = process.env["NODE_ENV"];
        this.JWT_SECRET = process.env["JWT_SECRET"];
        this.MONGODB_URI = process.env["MONGODB_URI"];
        this.CORS_ORIGINS = process.env["CORS_ORIGINS"];
    };
};

export const config = new Config();