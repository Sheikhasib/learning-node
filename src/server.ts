import { createServer, IncomingMessage, Server, ServerResponse } from "http";
import { routeHandler } from "./routes/route";
import config from "./config";

//* Server Creation
const server: Server = createServer((req: IncomingMessage, res: ServerResponse) => {
    routeHandler(req, res);
});

//* Server Running
server.listen(config.port, () => {
    console.log(`The server is running on port ${config.port}`);
});