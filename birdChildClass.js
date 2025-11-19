import Animal from "./animalBaseClass.js";

class Bird extends Animal {
  constructor(name, age, species, diet, wingSpan, canFly) {
    super(name, age, species, diet);
    this.wingSpan = wingSpan;
    this.canFly = canFly;
  }
  fly() {
    if (this.canFly) {
      console.log(`${this.name} is taking flight.`);
    } else {
      console.log(`${this.name} cannot fly.`);
    }
  }
}

export default Bird;
