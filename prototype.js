const Animal = {
    speak(){
        console.log("Animal is speaking...");
    }
};
const Dog = Object.create(Animal);

Dog.speak();


function Animal(spicies){
    this.species = spicies;
};
Animal.prototype.sound = function(){
    return `${this.species} makes a sound`;
}
let dog = new Animal("Dog");
console.log(dog.sound());
let dog2 = new Animal("Elephant");
console.log(dog2.sound());