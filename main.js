/**
 * 1. Maak een class voor een resultaat object
 *      - getters op leerlingID
 *      - getter en setter op resultaten
 *      - max is een private variable
 *
 * 2. bouw een server op die volgende routes doet werken:
 * http://localhost:4500/leerlingen => alle leerlingen in een lijst (naam voornaam)
 * http://localhost:4500/leerling/:ID => gemiddelde resultaat van de verschillende vakken
 * http://localhost:4500/resultaat/:ID/:VAK => resultaat van 1 lln
 * http://localhost:4500/resultaat/:VAK => algemeen gemiddelde van alle lln voor dat vak
 * http://localhost:4500/rapport/:ID => totaal rapport van een lln
 */
const express = require("express");
const { leerlingen } = require("./databank/leerlingen");
const { resultaten } = require("./databank/resultaten");
const app = express();

app.get("/leerlingen", (req, res) => {
  res.send(leerlingen);
});

app.get("/leerling/:ID", (req, res) => {
  leerling = leerlingen.find((leerling) => leerling.id == req.params.ID);
  res.send(leerling);
});

app.get("/resultaat/:ID/:VAK", (req, res) => {
  resultaat =
    resultaten
      .find((leerling) => leerling.leerling_id == req.params.ID)
      .vakken[
        req.params.VAK
      ].reduce((total, currentAmount) => total + currentAmount, 0) /
    resultaten.find((leerling) => leerling.leerling_id == req.params.ID).vakken[
      req.params.VAK
    ].length;

  res.send(resultaat);
});

app.get("/resultaat/:VAK", (req, res) => {
  totaalScoreLijst = [];
  for (persoon of resultaten) {
    length = persoon.vakken[req.params.VAK].length;
    totaalScore = persoon.vakken[req.params.VAK].reduce(
      (total, currentAmount) => total + currentAmount,
      0,
    );
    totaalScoreLijst.push(totaalScore / length);
  }
  gemiddeldeScore =
    totaalScoreLijst.reduce((tot, aantal) => tot + aantal, 0) /
    totaalScoreLijst.length;

  res.send(gemiddeldeScore);
});

app.get("/rapport/:ID", (req, res) => {
  punten = resultaten.find((leerling) => leerling.leerling_id == req.params.ID)[
    "vakken"
  ];

  gemiddeldepunten = [];
  for (const puntenVanVak of Object.entries(punten)) {
    gemiddeldepunten.push(
      `${puntenVanVak[0]}: ${
        puntenVanVak[1].reduce((tot, aantal) => tot + aantal, 0) /
        puntenVanVak.length
      }`,
    );
  }
  res.send(gemiddeldepunten);
});

app.listen(4500, (err) => {
  console.log("server actief op http://localhost:3000");
});
