"use strict";

async function getData() {
    try {
      const res = await fetch("someApi.com")
      if (!res.ok) {
        return
      }

      const data = await res.json()
      return data

    } catch (error) {
        console.log(error)
    }
}

async function main() {
  try {
    const mySpecialData = await getData()

  } catch (error) {
    console.log(error);
  }
}

main();