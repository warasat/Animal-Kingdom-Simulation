class Animal {
  constructor(name, age, species, diet) {
    this.name = name;
    this.age = age;
    this.species = species;
    this.diet = diet;
  }

  eat() {
    console.log(`${this.name} the ${this.species} is eating ${this.diet}.`);
  }
  sleep() {
    console.log(`${this.name} is sleeping`);
  }
  makeSound(volume) {
    console.log(`${this.name} makes a sound at ${volume} volume.`);
  }
  describe() {
    console.log(
      `This is a ${this.name}, a ${this.age}-year-old ,${this.species} that eats ${this.diet}.`
    );
  }
}

export default Animal;
