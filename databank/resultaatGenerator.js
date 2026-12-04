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
      return this[_resultaten];
    }
  }

  set resultaten(resultaten) {
    this[_resultaten] = resultaten;
  }

  voegResultaatToe(vak, resultaat) {
    //test logs
    //console.log(this[_resultaten]);
    //console.log(Object.keys(this[_resultaten][0])[0] == vak);

    const gekozenVakObject = this[_resultaten].find(
      (resultaat) => Object.keys(resultaat)[0] == vak,
    ); //gekozen vak object

    if (gekozenVakObject == undefined) {
      this[_resultaten].push({ [vak]: [resultaat] }); //maak nieuw object
    } else {
      const gekozenVakArray =
        gekozenVakObject[Object.keys(gekozenVakObject)[0]]; //gekozen vak array

      gekozenVakArray.push(resultaat); //voeg resultaat toe als laatste item van array

      this[_resultaten].find((resultaat) => Object.keys(resultaat) == vak)[
        vak
      ] = gekozenVakArray; //pas object aan in class naar de array
    }
  }
}

mijnLeerling = new leerling(105);
mijnLeerling.resultaten = [{ wiskunde: [7, 8, 3] }, { nederlands: [7, 8, 3] }];
mijnLeerling.voegResultaatToe("wiskunde", 5);
console.log(mijnLeerling.resultaten);
