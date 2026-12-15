
class Animal {
    constructor(name, legs, voice) {
        this.name = name;
        this.legs = legs;
        this.voice = voice;
    }

    static myType() { // static functions belong to class, not objects.
        console.log("I am an animal.");
    }

    speaks() {
        console.log(`${this.name} says ${this.voice}`);
    }

    legCount() {
        console.log(`${this.name} has ${this.legs} legs.`);
    }
};

let dog = new Animal('Dog', 4, 'bhao bhao');

dog.speaks();

Animal.myType();