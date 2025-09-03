// Imports
import express from "express";
import logReq from "./middleware/loggingMiddleware.mjs";
import globalErr from "./middleware/globalErrHandling.mjs";
import baseRoutes from "./routes/baseRoutes.mjs";
import fs from "fs";

// Setups
const app = express();
const PORT = 4000;

app.use(express.static("./styles"));

//  Build Template engine definition
app.engine("perscholas", (filePath, options, callback) => {
  fs.readFile(filePath, (err, content) => {
    if (err) return callback(err);

    let rendered;

    if (options.img) {
      rendered = content
        .toString()
        .replaceAll("#title#", options.title)
        .replace("#content#", options.content)
        .replace("#img#", options.img);
    } else {
      rendered = content
        .toString()
        .replaceAll("#title#", options.title)
        .replace("#content#", options.content);
    }

    return callback(null, rendered);
  });
});

app.set("views", "./views"); // Specify directory for templates
app.set("view engine", "perscholas"); // Register template engine

// Middleware
app.use(logReq);

// Routes
app.use("/", baseRoutes);
app.get("/home", (req, res) => {
  let option = {
    title: "ALAB 318.2.1:",
    content:
      "js, or simply Express, is a back end web application framework for building RESTful APIs with Node. js, released as free and open-source software under the MIT License. It is designed for building web applications and APIs. It has been called the de facto standard server framework for Node..",
    img: "https://cdn.worldvectorlogo.com/logos/expressjs.svg",
  };

  res.render("home", option);
});

app.get("/form", (req, res) => {
  let option = {
    title: "Name Form",
    content: "Your Username:",
  };
  res.render("form", option);
});

app.post("/some", (req, res) => {
  res.send("success");
});

// Global Error Hanlding Middleware
app.use(globalErr);

// Server Listener
app.listen(PORT, () => {
  console.log(`Server Running on Port: ${PORT}`);
});
