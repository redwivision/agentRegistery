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
let agents = [];

function evaluate(agent) {
    if (agent.res > 200) {
        return 'Elite';
    } else if (agent.res > 100) {
        return 'Reliable';
    } else {
        return 'Novice';
    }
}

function recruit(name, res) {
    let agent = {
        name: name,
        res: res,
        loyalty: true
    };
    agent.rank = evaluate(agent);
    agents.push(agent);
    console.log(name, "has been recruited");
}

const report = (agent) => {
    return "name: " + agent.name + " rank: " + agent.rank + " evaluation: " + agent.rank;
}

recruit('sami', 150);
recruit('ma', 200);
recruit('pops', 250);

agents.forEach(agent => console.log(report(agent)));

const totalres = agents.reduce((sum, agent) => sum + agent.res, 0);
console.log(`total resources: ${totalres}`);

let grouped = new Map();
agents.forEach(agent => {
    if (!grouped.has(agent.rank)) {
        grouped.set(agent.rank, []);
    }
    grouped.get(agent.rank).push(agent.name);
});
console.log(grouped);
let Reliableagents = agents.filter(agent => agent.res > 100);
console.log("Who i can work with ", Reliableagents)
let accessibleAgents = agents.map(agent => agent.name)
console.log(accessibleAgents)
