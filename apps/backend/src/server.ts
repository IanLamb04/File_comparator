import app from "./app";
import cors from "cors";

const corsOptions = {
    origin: [
        "http://localhost:3000",
        "http://localhost:5173",
    ],
    methods: [ "GET", "POST", "PUT", "DELETE" ],
    successStatus: 200,
};

app.use(cors(corsOptions));

// get the server object from the http module
import { Server } from "http";

// get port number from the .env file
const PORT: string | 3000 = process.env.PORT || 3000;

// imported app listens for requests on given server
const server: Server = app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

export default server;