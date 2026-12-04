_max = Symbol();
_leerling_id = Symbol();
_resultaten = Symbol();

class leerling {
  constructor(leerling_id) {
    this[_leerling_id] = leerling_id;
    this[_max] = 10;
    this[_resultaten] = null;
  }

  get leerling_id() {
    return this._leerling_id;
  }

  get resultaten() {
    if (this[_resultaten] == null) {
      console.log("er zijn nog geen resultaten");
    } else {
      return this.resultaten;
    }
  }

  set resultaten(resultaten) {
    this[_resultaten] = resultaten;
  }

  voegResultaatToe(toeGevoegdVak, resultaat) {
    const bestaandVak = this[_resultaten].find((item) => toeGevoegdVak in item); //steek het object in var als nog niet bestaat => undefined

    if (bestaandVak) {
      // als undefined dan niet waar
      bestaandVak[toeGevoegdVak].push(resultaat); //bestaat al dus voeg het achteraan toe
    } else {
      this[_resultaten].push({ [toeGevoegdVak]: [resultaat] }); //voeg het aan de array toe als het niet bestaat
    }
  }
}

mijnleerling = new leerling(105);
mijnleerling.resultaten = [{ wiskunde: [7, 8, 3] }, { nederlands: [7, 8, 3] }];
mijnleerling.voegResultaatToe("nederlands", [3, 9, 7]);
console.log(mijnleerling);

const resultaten = [
  {
    leerling_id: 101,
    max: 10,
    vakken: {
      wiskunde: [8.5, 9.0, 8.0],
      nederlands: [7.5, 8.0],
      geschiedenis: [9.0, 8.5],
    },
  },
  {
    leerling_id: 102,
    max: 10,
    vakken: {
      wiskunde: [6.0, 6.5],
      nederlands: [7.0, 7.5, 8.0],
      geschiedenis: [6.5, 7.0],
    },
  },
  {
    leerling_id: 103,
    max: 10,
    vakken: {
      wiskunde: [9.5, 9.0],
      nederlands: [6.5, 7.0],
      geschiedenis: [8.0, 7.5, 8.5],
    },
  },
  {
    leerling_id: 104,
    max: 10,
    vakken: {
      wiskunde: [7.0, 7.5],
      nederlands: [8.5, 9.0],
      geschiedenis: [7.5, 8.0],
    },
  },
];

module.exports = { resultaten };
