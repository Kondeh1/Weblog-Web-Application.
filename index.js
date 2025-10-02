import express from "express";
import bodyParser from "body-parser";
import fs from "fs";

const blogApp = express();
const port = 3000;

blogApp.use(express.static("public"));

blogApp.use(bodyParser.urlencoded({ extended: true }));

// function passwordCheck(req, res, next) {
//   // const password = req.body["Password"];
//    passWord = req.body["passWord"];

//   if (passWord === "Kondeh") {
//     userIsAuthorised = true;
//   }
//   next();
// }

// blogApp.use(passwordCheck);

blogApp.get("/", (req, res) => {
  res.render("index.ejs");
});

// blogApp.get("/singin", (req, res) => {
//   res.render("index.ejs");
// });

blogApp.post("/submit", (req, res) => {
  res.render("index.ejs");
});

blogApp.post("/login", (req, res) => {
  const userName = req.body["userName"];
  const password = req.body["passWord"];

  if (userName === "Moriba" && password === "123") {
    res.render("main.ejs");
  } else {
    res.render("index.ejs");
  }
});

blogApp.post("/post", (req, res) => {
  console.log(req.body);
  const heading = req.body["heading"];
  const context = req.body["context"];
  const date = new Date().toLocaleDateString();

  fs.appendFile(
    "contents.txt",
    `[ POST HEADING: 👉 "  ${heading}" ]...,

    [ POST CONTENT: 👉 "  ${context}" ]...,

    [ POST DATE:  "  ${date}" ] .................................`,
    (err) => {
      if (err) {
        console.log("An error occure when loading the file.");
      } else {
        console.log("file load successfully");
      }
    }
  );

  res.render("main.ejs", {});
});

blogApp.get("/view", (req, res) => {
  let read = fs.readFile("contents.txt", "utf8", (err, data) => {
    if (err) {
      console.log("An error occure when loading the file.", err);
    }

    res.render("ViewPost.ejs", {
      Post: data,
    });
  });
});

blogApp.get("/home", (req, res) => {
  res.render("main.ejs");
});

blogApp.get("/post", (req, res) => {
  // res.render("viewPost.ejs");
  let read = fs.readFile("contents.txt", "utf8", (err, data) => {
    if (err) {
      console.log("An error occure when loading the file.", err);
    }

    // console.log("file load successfully", data);
    res.render("ViewPost.ejs", {
      Post: data,
    });
  });
});

blogApp.get("/about", (req, res) => {
  res.render("index.ejs.ejs");
});

blogApp.get("/logOut", (req, res) => {
  res.render("index.ejs");
});

blogApp.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}/`);
});
