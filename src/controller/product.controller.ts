import type { IncomingMessage, ServerResponse } from "http";
import { insertProduct, readProduct } from "../service/product.service";
import type { IProduct } from "../types/product.type";
import { parseBody } from "../utility/parseBody";
import { sendResponse } from "../utility/sendResponse";

export const productController = async (
  req: IncomingMessage,
  res: ServerResponse,
) => {
  // console.log("Request: ", req);
  const url = req.url;
  const method = req.method;

  // Products => /products/1.split('/') => ['', 'products', '1']
  const urlParts = url?.split("/"); //
  // console.log(urlParts);
  const id =
    urlParts && urlParts[1] === "products" ? Number(urlParts[2]) : null;
  //* urlParts && urlParts[1] === 'products' => Check if urlParts exists AND the route is /products/...
  //* Number(urlParts[2]) => Grab the ID and convert it to a number
  //* null => If No ID found in the URL
  // console.log("This the actual id: ", id);

  // Get all products
  if (url === "/products" && method === "GET") {
    try {
      const products = await readProduct(); // [{}, {}, {}]

      sendResponse(res, 200, true, "Products retrived successfully", products);
      return;
    } catch (error) {
      sendResponse(res, 500, false, "Something went wrong", error);
      return;
    }
  }
  // Get single product
  else if (method === "GET" && id !== null) {
    const products = await readProduct();
    const product = products.find((product: IProduct) => product.id === id);
    console.log(product);

    // Check if the product id is not matched/found
    if (!product) {
      sendResponse(res, 404, false, "Product not found", null);
      return; // stop the function if the product is not found
    }

    // Check if the product id is matched/found
    try {
      sendResponse(
        res,
        200,
        true,
        "Single Product retrived successfully",
        product,
      );
      return;
    } catch (error) {
      sendResponse(res, 500, false, "Something went wrong", error);
      return;
    }
  }
  // Create new product using "POST" method
  else if (method === "POST" && url === "/products") {
    const body = await parseBody(req);
    console.log("Body: ", body);

    const newProduct = {
      id: Date.now(),
      ...body,
    };
    // console.log(newProduct);

    //* Add new data/product to the database
    const products = await readProduct();
    products.push(newProduct); // [{}, {}, {}, {new data}]
    // console.log(products);

    //* Write/insert the new data to the file(database => db.json)
    await insertProduct(products);

    try {
      sendResponse(
        res,
        201,
        true,
        "New product created successfully",
        newProduct,
      );
      return;
    } catch (error) {
      sendResponse(res, 500, false, "Something went wrong", error);
      return;
    }
  }
  // Update product using "PUT" method
  else if (method === "PUT" && id !== null) {
    const body = await parseBody(req);
    const products = await readProduct();

    //
    const index = products.findIndex((product: IProduct) => product.id === id); // find the index of the product => [0], [1], [2]...
    console.log(index);
    if (index < 0) {
      // if the index is less than 0 => (-1)
      // Send a "Not Found" Response
      sendResponse(res, 404, false, "Product not found", null);
      return;
    }

    // console.log(products[index]);
    products[index] = {
      // products[index] = { ... } => "Go to position "index" in the array and replace whatever is there with this new object"
      id: products[index].id, // "Keep the original ID — don't let it change"
      ...body,
    };

    // Rewrite the products array to the database
    await insertProduct(products); // update the database with the new data

    try {
      sendResponse(
        res,
        200,
        true,
        "Product updated successfully",
        products[index], // "Send the updated product back to the client"
      );
      return;
    } catch (error) {
      sendResponse(res, 500, false, "Something went wrong", error);
      return;
    }
  }
  // Delete product using "DELETE" method
  else if (method === "DELETE" && id !== null) {
    const products = await readProduct();
    const index = products.findIndex((product: IProduct) => product.id === id); // find the index of the product => [0], [1], [2]...
    console.log(index);
    if (index < 0) {
      // if the index is less than 0 (-1)
      // Send a "Not Found" Response
      sendResponse(res, 404, false, "Product not found", null);
      return;
    }

    // const arr = ["1", "2", "3", "4", "5"];
    // arr.splice(2, 1); // remove the element at index 2 => 3
    // console.log(arr);

    console.log(products[index]);
    products.splice(index, 1); // remove the product from the array
    console.log(products);

    // Rewrite the products array to the database
    await insertProduct(products); // delete and update the database with the new data

    try {
      sendResponse(res, 200, true, "Product deleted successfully", null);
      return;
    } catch (error) {
      sendResponse(res, 500, false, "Something went wrong", error);
      return;
    }
  }
};
