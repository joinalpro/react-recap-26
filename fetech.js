const wePerson = {
    name:"Alom", 
    age: 33,
    friends: ["bd","CN","Am"],
    family: {
        fatherName: "Uddin",
        motherName: "Jorna"
    }
}


const jsonData = JSON.stringify(wePerson);

const planData = JSON.parse(jsonData)
console.log(planData)
// fetch
