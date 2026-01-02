const { default: mongoose } = require("mongoose");

function dbconnct() {
  mongoose
    .connect(
      "mongodb+srv://mamun:mamun6969@cluster0.8qaxlp8.mongodb.net/mamun?appName=Cluster0"
    )
    .then(() => {
      console.log("Database Connect Scuccessfully");
    })
    .catch((err) => {
      console.log(err);
    });
}

module.exports = dbconnct;
