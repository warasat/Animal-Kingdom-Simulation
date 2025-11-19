import Fish from "./fishChildClass.js";

class Shark extends Fish {
  constructor(name, age) {
    super(name, age, "Shark", "carnivore", "saltwater");
  }
  makeSound() {
    console.log(`${this.name} is silent`);
    //super.makeSound();
  }
}
export default Shark;
