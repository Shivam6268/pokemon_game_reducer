
const pokemonNames = [
    "bulbasaur", "ivysaur", "venusaur", "charmander", "charmeleon", "charizard", "squirtle", "wartortle", "blastoise",
    "caterpie", "metapod", "butterfree", "weedle", "kakuna", "beedrill", "pidgey", "pidgeotto", "pidgeot", "rattata", "raticate",
    "spearow", "fearow", "ekans", "arbok", "pikachu", "raichu", "sandshrew", "sandslash", "nidoran-f", "nidorina",
    "nidoqueen", "nidoran-m", "nidorino", "nidoking", "clefairy", "clefable", "vulpix", "ninetales", "jigglypuff", "wigglytuff",
    "zubat", "golbat", "oddish", "gloom", "vileplume", "paras", "parasect", "venonat", "venomoth", "diglett", "dugtrio",
    "meowth", "persian", "psyduck", "golduck", "mankey", "primeape", "growlithe", "arcanine", "poliwag", "poliwhirl",
    "poliwrath", "abra", "kadabra", "alakazam", "machop", "machoke", "machamp", "bellsprout", "weepinbell", "victreebel",
    "tentacool", "tentacruel", "geodude", "graveler", "golem", "ponyta", "rapidash", "slowpoke", "slowbro", "magnemite",
    "magneton", "farfetchd", "doduo", "dodrio", "seel", "dewgong", "grimer", "muk", "shellder", "cloyster", "gastly",
    "haunter", "gengar", "onix", "drowzee", "hypno", "krabby", "kingler", "voltorb", "electrode", "exeggcute", "exeggutor",
    "cubone", "marowak", "hitmonlee", "hitmonchan", "lickitung", "koffing", "weezing", "rhyhorn", "rhydon", "chansey",
    "tangela", "kangaskhan", "horsea", "seadra", "goldeen", "seaking", "staryu", "starmie", "mr-mime", "scyther", "jynx",
    "electabuzz", "magmar", "pinsir", "tauros", "magikarp", "gyarados", "lapras", "ditto", "eevee", "vaporeon", "jolteon",
    "flareon", "porygon", "omanyte", "omastar", "kabuto", "kabutops", "aerodactyl", "snorlax", "articuno", "zapdos", "moltres",
    "dratini", "dragonair", "dragonite", "mewtwo", "mew",
    "chikorita", "bayleef", "meganium", "cyndaquil", "quilava", "typhlosion", "totodile", "croconaw", "feraligatr",
    "sentret", "furret", "hoothoot", "noctowl", "ledyba", "ledian", "spinarak", "ariados", "crobat", "chinchou", "lanturn",
    "pichu", "cleffa", "igglybuff", "togepi", "togetic", "natu", "xatu", "mareep", "flaaffy", "ampharos", "bellossom",
    "marill", "azumarill", "sudowoodo", "politoed", "hoppip", "skiploom", "jumpluff", "aipom", "sunkern", "sunflora",
    "yanma", "wooper", "quagsire", "espeon", "umbreon", "murkrow", "slowking", "misdreavus", "unown", "wobbuffet", "girafarig",
    "pineco", "forretress", "dunsparce", "gligar", "steelix", "snubbull", "granbull", "qwilfish", "scizor", "shuckle",
    "heracross", "sneasel", "teddiursa", "ursaring", "slugma", "magcargo", "swinub", "piloswine", "corsola", "remoraid",
    "octillery", "delibird", "mantine", "skarmory", "houndour", "houndoom", "kingdra", "phanpy", "donphan", "porygon2",
    "stantler", "smeargle", "tyrogue", "hitmontop", "smoochum", "elekid", "magby", "miltank", "blissey", "raikou", "entei",
    "suicune", "larvitar", "pupitar", "tyranitar", "lugia", "ho-oh", "celebi"
];

import { useContext, useState } from "react";
import PokeContext from "../context/PokeContext";


const Form = () => {

    const { pokemon, dispatch, score, chances } = useContext(PokeContext)


    const options = []

    options.push(pokemon?.name)


    let count = 0

    while (count < 3) {
        const randomNumber = Math.floor(Math.random() * 250 + 1)
        options.push(pokemonNames[randomNumber])
        count++
    }

    const shuffled = Array.from(options).sort(() => Math.random() - 0.5);


    const checkAnswer = (opt) => {



        if (opt === pokemon?.name) {
            dispatch({
                type: "INCREACE_SCORE"
            })
        }
        else {
            dispatch({
                type: "DECREACE_CHANCES"
            })
        }

    }

   

    if (score === 1000 || chances === 0) {
        return (
            <div className='border mt-10 p-2 rounded-sm'>
                <button onClick={() => window.location.href = "./"} className='w-full bg-blue-400 text-white p-1 rounded-sm cursor-pointer hover:bg-blue-600'>Try Again</button>
            </div>
        )
    }



    return (
        <div className="p-4 text-center">
            <h2 className="text-xl mb-4">Guess the Pokémon!</h2>

            <div className="grid grid-cols-2 gap-4">
                {shuffled.map((opt, i) => {

                    let btnStyle = "border rounded-lg p-2 hover:bg-gray-200"

                   

                    return (


                        <button
                            key={i}
                            onClick={() => checkAnswer(opt)}
                            className={btnStyle}
                        >
                            {opt}

                        </button>
                    )


                })}
            </div>
        </div>
    );
}

export default Form