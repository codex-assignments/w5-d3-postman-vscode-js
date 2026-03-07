"use strict";

async function getSomeCoolData(url) {
  try {
    const response = await fetch(url);
      console.log(pokemonData);

    if (!response.ok) {
      console.log("It was not ok");
      return;
    }
    const pokemonData = await response.json();

    return pokemonData;
  } catch (error) {
    console.log(error);
    document.writeln(error);
  }
}



async function prompt(apiKey) {
    const input = { prompt: "Where did the phrase Hello World come from" };


    const url =
        "https://api.cloudflare.com/client/v4/accounts/449ef439dd95c2dff1dc8801a4850f2b/ai/run/@cf/meta/llama-3-8b-instruct";
    
    try {
        const options = {
          method: "POST",
          body: JSON.stringify(input),
          headers: { Authorization: "Bearer " + apiKey },
        };
        const res = await fetch(url, options)
        if (!res.ok) {
            return
        }
        const data = res.json()
        return data
    } catch (error) {
        console.log(error)
    }
}

// get the apikey

async function getKey() {
    try {
        const options = {
            method: "POST"

        }
        const res = await fetch("https://proxy-key-0udy.onrender.com/get-key", options);
        
    } catch (error) {
        console.log(error)
    }
}


// const allPokemon = getSomeCoolData("https://pokeapi.co/api/v2/pokemon/");

async function main() {
    try {
        // const allPokemon = await getSomeCoolData("https://pokeapi.co/api/v2/pokemon/");
        // console.log(allPokemon)

        const apiKey = await getKey()
        console.log(apiKey)
        const responseFromAI = await prompt(apiKey.key)

        document.writeln(responseFromAI.result.response);
        console.log(responseFromAI)


    } catch (error) {
        console.log(error);
    }
}

main()
