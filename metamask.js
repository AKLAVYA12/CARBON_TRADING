const express = require('express');
const bodyparser = require('body-parser');
const path = require('path');
const app = express();

app.use(bodyparser.urlencoded({extended: true}));
app.use(express.static(path.join(__dirname, "public")));

app.post("/connect" , (req,res) => {
  console.log("metamask connection req...!");
  res.redirect("/dashboard.html");
});
