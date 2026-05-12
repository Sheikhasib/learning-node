import type { IncomingMessage } from "http";

export const parseBody =  (req: IncomingMessage): Promise<any> => { //* Returns a Promise — meaning "give the result later, not right now"
    return new Promise((resolve, reject) => {
        let body = ""; //* collection bucket — starts empty, fills up as chunks arrive
        // console.log(req);
        req.on("data", (chunk) => { //*  "Every time a new piece of data arrives, run this function"
            body += chunk; //*  "Every time a new piece of data arrives, add it to the body variable"
        });
        req.on("end", () => { //*  "When all the data has arrived, run this function"
            try {
                resolve(JSON.parse(body)); //* resolve => "Here's finally the parsed data — success!"
            } catch (error) {
                reject(error); //* reject => "Something went wrong — failure!"
            }
        })
    })
}