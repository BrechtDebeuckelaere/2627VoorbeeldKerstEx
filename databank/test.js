_max = Symbol();
_leerling_id = Symbol();
_resultaten = Symbol();

class leerling {
  constructor(ID) {
    this.ID = ID;
  }
  get leerling_id() {
    return this._leerling_id;
  }
  get resultaten() {
    if ((this[_resultaten] = null)) {
      console.log("er zijn nog geen resultaten");
    } else {
      return this.resultaten;
    }
  }
}

mijnleerling = new leerling(105);
console.log(mijnleerling);
