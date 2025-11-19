import Animal from "./animalBaseClass.js";

class Mammal extends Animal {
  constructor(name, age, species, diet, furColor) {
    super(name, age, species, diet);
    this.furColor = furColor;
  }
  giveBirth() {
    console.log(`${this.name} is giving birth to live young.`);
  }
}

export default Mammal;
