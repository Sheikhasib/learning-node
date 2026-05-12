import path from "path";
import fs from "fs";

const  filePath = path.join(process.cwd(), './src/database/db.json');

export const readProduct = () => {
    // console.log(process.cwd()); // returns the current working directory
    // console.log(filePath);
    const products = fs.readFileSync(filePath, 'utf-8'); // utf-8 = convert buffer type to human readable
    // console.log(products.toString());
    // console.log(JSON.parse(products)); // convert string to object because we want to return an object
    return JSON.parse(products); //* return an object to the product.controller file
};

// Converts the products array to a JSON string and writes it to a file, so data is saved permanently instead of being lost when the server restarts.

export const insertProduct = (payload: any) => {
    console.log(JSON.stringify(payload));
    fs.writeFileSync(filePath, JSON.stringify(payload));
}