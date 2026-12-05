import { Application, json, NextFunction, Request, Response, urlencoded } from "express";
import cors from "cors";
import compression from "compression";
import helmet from "helmet"
import { corsOptions } from "@/config/cors.config";
import { createLogger, HalError } from "hal-response";
import { StatusCodes } from "http-status-codes";
import { mainRoutes } from "@/routes";

const log = createLogger({filename:"server.ts"});


const SERVER_PORT=8000;

export const Start = (app:Application) => {
    standardMiddleware(app);
    routesHandler(app)
    errorHAndler(app);
    startServer(app);
};

function standardMiddleware (app:Application) {
    app.use(json({limit:"100mb"}));
    app.use(urlencoded({limit:"100mb",extended:true}))
    app.use(cors(corsOptions));
    app.use(compression());
    app.use(helmet());
};

function routesHandler (app:Application) {
    app.use("/health",(_req:Request,res:Response)=>{res.send("Server is up and running")})
    app.use("/api/v1", mainRoutes())
};

function errorHAndler(app: Application) {

    app.use("/", (req: Request, res: Response) => {
        const fullUrl = `${req.protocol}://${req.get('host')}${req.originalUrl}`;
        res.status(StatusCodes.BAD_GATEWAY).json({
            success: false,
            statusCode: StatusCodes.BAD_GATEWAY,
            error: {
                code: "INTERNAL_SERVER_ERROR",
                message: "Invalid request or error not accord",
                details: { url: fullUrl }
            },
        })
    })

    app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
        log.error(err.message,err)

        if (err instanceof HalError) {
            res.status(err.statusCode).json(err.serialize())
        } else {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
                success: false,
                statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
                error: {
                    code: "INTERNAL_SERVER_ERROR",
                    message: "Invalid request or error not accord",
                },
            })
        }

    })
};


function startServer (app:Application) {
    app.listen(SERVER_PORT,()=>{
        log.info(`Server is up and running on port ${SERVER_PORT}`)
    });
};