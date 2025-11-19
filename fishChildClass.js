import Animal from "./animalBaseClass.js";

class Fish extends Animal {
  constructor(name, age, species, diet, waterType) {
    super(name, age, species, diet);
    this.waterType = waterType;
  }
  swim() {
    console.log(`${this.name} is swimming in the ${this.waterType} water.`);
  }
}
export default Fish;
