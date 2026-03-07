'use strict';

const randomNumber = Math.floor(Math.random() * 1350) + 1;
const mainEl = document.getElementById("main");

//function to fetch data from api
async function getPokemon(id) {
    try {
        const res = await fetch("https://pokeapi.co/api/v2/pokemon/"+id);
        // res guard statement
        if (!res.ok) {
            //instead of return
            throw new Error("Something went wrong with fetching pokemon")
        }
        // log json
        const data = await res.json()
        console.log(data);
        console.log("Name: " + data.name)
        console.log("Type: " + data.types[0].type.name);

        const h2Name = document.createElement("h2")
        const h2Type = document.createElement("h2");

        h2Name.textContent = "Name: " + data.name
        h2Type.textContent = "Type: " + data.types[0].type.name;
        mainEl.appendChild(h2Name);
        mainEl.appendChild(h2Type);



    } catch (error) {
        console.log(error)
    }
}

getPokemon(randomNumber)