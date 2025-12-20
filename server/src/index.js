import dotenv from "dotenv";

// Configure Env Variables
dotenv.config({
    path: './.env'
});

const startServer = async () => {
    try {
        const connectDB = (await import("./config/db.js")).default;
        const { app } = await import("./app.js");

        await connectDB();
        const port = process.env.PORT || 8000;
        app.listen(port || 8000, () => {
            console.log(`Server is running at port : ${port}`);
        });
    } catch (err) {
        console.log("Startup error: ", err);
    }
};

startServer();