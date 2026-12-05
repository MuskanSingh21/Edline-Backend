import { createLogger } from "hal-response";
import mongoose from "mongoose";
import { config } from "@/config/env.config";

const log = createLogger({filename:"dbConnection.ts"});


export const DbConnection = async () => {
    try {
        let isConnected = false;
        do{
            const connection = await mongoose.connect(config.MONGODB_URI!,{dbName:"edline"});
            log.info(`Mongodb connection stablish successfully`);
            log.info(`connection host is : ${connection.connection.host}`);
            isConnected = true;
        }while(!isConnected)
    } catch (error) {
        log.error("Mongodb connection failed",error);
        log.info("mongodb connection retry.............")
    }
};