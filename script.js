'use strict';

async function getSomeCoolData() {
    try {
        const response = await fetch("https://pokeapi.co/api/v2/pokemon/"); 
        const pokemonData = await response.json();
        console.log(pokemonData.count)
    } catch (error) {
        console.log(error) 
        document.writeln(error)
    }
}

getSomeCoolData()