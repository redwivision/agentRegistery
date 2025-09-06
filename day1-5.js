/*
let name = "red"
let age = 15
let dominatingfreelancing = false
age = age + 5
console.log(name, age, dominatingfreelancing)
inf = 0 - 100
switch (inf) {
    case inf > 80:
        console.log('dominant')
        break;
    case inf > 50:
        console.log('strong')
        break;
    case inf > 30:
        console.log('emerging')
    default:
        console.log('weak')
        break;
}
for (let i = 0; i < 11; i++) {
    console.log(i)
}
let asd = 5
while (asd >0) {
    console.log(asd)
    asd--
}
let s = "accesing system ..."
let no = 0
do {
    console.log(s  + (no + 1))
    no++
} while (no < 3);

function greetAgent(name) {
    console.log('welcome ' + name)
}
greetAgent("red")

const calin = function(cash, favors) {
    return cash + favors
}
console.log(calin(80, 23))

const intrep = (str) => {
    return "Intel: " + str
}
console.log(intrep('qwed'))
*/
let agents = []

function recruit(name, rank, res) {
    let agent = {
        name: name,
        rank: rank,
        res: res, 
        loyalty: true
    };
    agents.push(agent);
    console.log(name, "has been recruited")
}
function evaluate(agent) {
    if (agent.res > 200) {
        return "Elite"
    }
    else if (agent.res > 100) {
        return "reliable"
    }
    else {
        return "Expandable"
    }
}
const totalres = function() {
    let sum = 0
    for (let i = 0; i < agents.length; i++) {
        sum += agents[i].res
    }
    return sum
}

const report = (agent) => {
    return "name: " + agent.name + " rank: " + agent.rank + " evaluation: " + evaluate(agent)
}
recruit('sami', null, 150)
for (let i = 0; i < agents.length; i++) {
    console.log(report(agents[i]));
}
console.log("total resources: " + totalres())