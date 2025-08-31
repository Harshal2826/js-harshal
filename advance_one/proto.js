// let myName="hitesh     "
// let mychannel="chai    "
// console.log(myName.truelength);


let myheros=["thor", "spiderman"]

let heroPower={
    thor:"hammer",
    spiderman:"sling",

    getSpiderPower:function(){
        console.log(`Spidy power is ${this.spiderman}`);
        
    }
}
//Directly adding function to highest hierarchy 
Object.prototype.harshal=function(){
    console.log(`harshal is present in all objects`);
    
}

Array.prototype.mudgal=function(){
    console.log("mudgal is present");
    
}
myheros.harshal()
heroPower.harshal()
myheros.mudgal()

// inheritance

const User = {
    name: "chai",
    email: "chai@google.com"
}

const Teacher = {
    makeVideo: true
}

const TeachingSupport = {
    isAvailable: false
}

const TASupport = {
    makeAssignment: 'JS assignment',
    fullTime: true,
    __proto__: TeachingSupport
}

Teacher.__proto__ = User

// modern syntax
Object.setPrototypeOf(TeachingSupport, Teacher)

let anotherUsername = "ChaiAurCode     "

String.prototype.trueLength = function(){
    console.log(`${this}`);
    console.log(`True length is: ${this.trim().length}`);
}

anotherUsername.trueLength()
"hitesh".trueLength()
"iceTea".trueLength()