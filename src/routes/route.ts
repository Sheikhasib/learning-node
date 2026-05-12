import type { IncomingMessage, ServerResponse } from "http";
import { productController } from "../controller/product.controller";

export const routeHandler = (req: IncomingMessage, res: ServerResponse) => {
    // console.log(req.url); // '/', '/user', '/products', '/about' etc.
    // console.log(req.method); // 'GET', 'POST', 'PUT', 'DELETE' etc.

    const url = req.url;
    const method = req.method;

    if(url === '/' && method === 'GET') {
        // console.log("This is root route");
        res.writeHead(200, {"content-type": "application/json"}); // 200 = OK
        // res.end({message: "This is root route"});
        res.end(JSON.stringify({message: "This is root route"})); // when we send a response or request from server to client, we need to send it as a string or JSON.stringify(buffer) format
    }
    else if(url?.startsWith("/products")) {
        productController(req, res);
    }
    else {
        res.writeHead(404, {"content-type": "application/json"}); // 404 = Not Found
        res.end(JSON.stringify({message:"Route not found"}));
    }
};