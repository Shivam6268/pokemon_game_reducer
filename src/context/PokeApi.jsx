export const FetchPokeData = async () => {

    const ramdomNumber = Math.floor(Math.random() * 250 + 1)


    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${ramdomNumber}`)

    const data = await response.json() 

    return {
        name: data.name,
        imageUrl: data.sprites.other.dream_world.front_default
    }
}