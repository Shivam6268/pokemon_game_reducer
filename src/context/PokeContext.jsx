import { createContext, useReducer } from "react";
import PokeReducer from "./PokeReducer"

const PokeContext = createContext() 

export const PokeProvider = ({children}) => {

    const initailState = {
        score: 0,
        chances: 3,
        pokemon: null,
        toggle: false,
        updateLavel: "easy",
        correctAnswer: 0,
        wrongAnswer: 0,
        timer: 10
    }

    const [state, dispatch] = useReducer(PokeReducer, initailState)

    return(
        <PokeContext.Provider value={{...state, dispatch}}>
            {children}
        </PokeContext.Provider>
    )
} 

export default PokeContext