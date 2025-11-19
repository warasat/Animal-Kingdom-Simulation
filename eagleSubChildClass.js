import Bird from "./birdChildClass.js";
class Eagle extends Bird {
  constructor(name, age, wingSpan) {
    super(name, age, "Bird", "carnivore", wingSpan, true);
  }
  makeSound(volume) {
    console.log(`${this.name} SKREES at ${volume} volume.`);
    super.makeSound(volume);
  }
}
export default Eagle;
