const jokes = require("./joke.json");

function random(arr) {
    const index = Math.floor(Math.random() * arr.length);
    return arr[index].joke;
}

module.exports = {
    any: () => random(jokes),

    child: () => random(jokes.filter(j => j.type === "child")),

    friend: () => random(jokes.filter(j => j.type === "friend")),

    school: () => random(jokes.filter(j => j.type === "school")),

    tech: () => random(jokes.filter(j => j.type === "tech")),

    adult: () => random(jokes.filter(j => j.type === "adult"))
};
