import "dotenv/config"; 
import app from './app';
import dotenv from 'dotenv';
import path from 'path';
import { auth } from "./lib/auth";

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const PORT = process.env.PORT || 4000;

// console.log("Current Directory:", process.cwd());
// console.log("Path to .env:", path.resolve(__dirname, '../../.env'));
// const result = dotenv.config({ path: path.resolve(__dirname, '../../.env') });
// if (result.error) {
//   console.error("Dotenv Error:", result.error);
// } else {
//   console.log("Dotenv loaded successfully!");
// }

app.listen(PORT, () => {
  console.log(`Server ready at: http://localhost:4000`);
});


app.all("/api/auth/*", (req : any, res) => {
  return auth.handler(req);
});

export * from "./lib/auth";