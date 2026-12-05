import express from "express";
import { Start } from "@/server";
import { DbConnection } from "@/dbConnection";

// this is the starting point of the application
const intiServer = () => {
    const app = express();
    Start(app);
    DbConnection();
};

intiServer();

