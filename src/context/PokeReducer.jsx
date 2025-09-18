 const PokeReducer = (state, action) => {
    switch (action.type){
        case "GET_POKE_DATA":
            return{
                ...state,
                pokemon: action.payload,
                toggle: false
            }
        case "INCREACE_SCORE":
            return{
                ...state,
                score: state.score + 100,
                toggle: true,
                correctAnswer: state.correctAnswer + 1
            }
        case "DECREACE_CHANCES":
            return{
                ...state,
                chances: state.chances - 1,
                toggle: true,
                wrongAnswer : state.wrongAnswer + 1
            }
        case "UPDATE_LAVEL":
            return{
                ...state,
                updateLavel: action.payload
            }
        default :
           return state
    }
 }


 export default PokeReducer