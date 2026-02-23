const fs = require("fs");
const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());
const data = JSON.parse(fs.readFileSync(`${__dirname}/data/data.json`));
console.log(data);
const port = 3000;
app
  .route("/api/v1/players")
  .get((req, res) => {
    res.status(200).json({
      status: "success",
      data: {
        players: data,
      },
    });
  })
  .post((req, res) => {
    const id = data[data.length - 1].id + 1;
    const newPlayer = { id: id, ...req.body };
    data.push(newPlayer);

    fs.writeFile(`${__dirname}/data/data.json`, JSON.stringify(data), (err) => {
      res.status(201).json({
        status: "success",
        data: {
          newPlayer,
        },
      });
    });
  });

app.route("/api/v1/players/:id").get((req, res) => {
  const player = data.find((p) => p.id === Number(req.params.id));
  if (!player) {
    res.status(404).json({
      status: "fail",
      message: "incorrect player id",
    });
  }
  res.status(200).json({
    status: "sucess",
    data: [player],
  });
});
app.listen(port, () => {
  console.log(`listening to port ${port}`);
});
