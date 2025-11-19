import Mammal from "./mammalChildClass";

class Lion extends Mammal {
  constructor(name, age, furColor) {
    super(name, age, "Lion", "carnivore", furColor);
  }
  makeSound() {
    console.log(`${this.name} ROARS`);
    super.makeSound();
  }
}

export default Lion;
