class User{
    constructor(username,email,password){
        this.username=username
        this.email=email
        this.password=password
    }

    encryptpassword(){
        return `${this.password}abc`
    }
}

const chai= User("chai","chai@","123")
console.log(chai.encryptpassword());