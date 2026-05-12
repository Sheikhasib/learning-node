import type { ServerResponse } from "http";

export const sendResponse = (
  res: ServerResponse,
  statusCode: number,
  success: boolean,
  message: string,
  data: any,
) => {
  const response = {
    success,
    statusCode,
    message,
    data,
  };

  res.writeHead(200, { "content-type": "application/json" }); // 200 = OK
  res.end(
    JSON.stringify({
        response
    }),
  );
};
