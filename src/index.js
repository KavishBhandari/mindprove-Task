require('dotenv').config();
const express = require('express');

const app = express();

const indexRoutes = require("./api/indexRoute");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/public", express.static('../public'));
app.use("/api/v1", indexRoutes);

app.use((req, res, next) => {
    return res.status(404).json({
        message : 'Route not found'
    });
});

app.listen(process.env.PORT || 3000, () => {
    console.log(`Server is running on port ${process.env.PORT || 3000}`);
});
