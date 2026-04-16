import "dotenv/config";

export function getENV(key: string):string {
    const value = process.env[key];

    if(value === undefined || value === ""){
        throw new Error(`Missing required environment variable: ${key}`)
    }

    return value;
}

export const env = {
    DATABASE_URL: getENV("DATABASE_URL"),
    PORT: getENV("PORT"),
    NODE_ENV: getENV("NODE_ENV")
}