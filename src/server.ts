
import express from "express";
import { routes } from "./routes";
import {serverAdapter} from "./board"

const app = express();

app.use(express.json());
app.use('/admin/queues', serverAdapter.getRouter())
app.use(routes);

export { app };