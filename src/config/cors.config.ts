
import type { CorsOptions } from "cors";
import { config } from "@/config/env.config";



export const corsOptions: CorsOptions = {
    origin: (origin, callback) => {

        const allowedOrigins = config.CORS_ORIGINS?.split(",") as string[];
        // Allow requests without Origin (Postman, server-to-server, etc.)
        if (!origin) {
            return callback(null, true);
        }

        if (allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        return callback(new Error("Not allowed by CORS"));
    },

    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
};
