import { httpServerHandler } from "cloudflare:node";
import express from "express";
import v0Router from "./router";
import uploadMiddleware from "./middleware/upload";

const app = express();

app.use(express.json());

app.use("/v0", uploadMiddleware.single('file'), v0Router);


app.listen(3000);
export default httpServerHandler({ port: 3000 });