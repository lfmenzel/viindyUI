import mockData from "./mock/mock-data.json";
import express from "express";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();
const serverHOST = process.env.SERVER_HOST;
const serverPort = process.env.SERVER_PORT;
const serverURL = serverPort ? `${serverHOST}:${serverPort}` : `${serverHOST}`;

const clientHOST = process.env.CLIENT_HOST;
const clientPort = process.env.CLIENT_PORT;
const clientURL = clientPort ? `${clientHOST}:${clientPort}` : `${clientHOST}`;

const corsOptions = {
    origin: clientURL,
    methods: "GET,POST",
};

const app = express();
app.use(cors(corsOptions));
app.use(express.json());

app.use((req, res, next) => {
    // console.log(req.method, req.hostname, req.path);
    next();
});

app.get(`/`, async (req, res) => {
    res.status(200).json("ok");
});

app.get(`/favicon.ico`, async (req, res) => {
    res.status(200).json("ok");
});

app.get(`/favicon.png`, async (req, res) => {
    res.status(200).json("ok");
});

// TODO Make it sliceable
app.get(`/api/pages`, async (req, res) => {
    // console.log(`info`, infoDB.data)
    const query = req.query.query
    const offset = req.query.offset
    const limit = req.query.limit
    res.status(200).json(mockData);
});

app.get(`/api/version`, async (req, res) => {
    res.status(200).json({version: "0.0.1"});
});

app.listen(serverPort, () => console.log(`viindy Tree API is running on ${serverURL}`));

export default app;