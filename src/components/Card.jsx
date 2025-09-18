import { useContext, useEffect } from "react"

import PokeContext from "../context/PokeContext"
import { FetchPokeData } from "../context/PokeApi"

const Card = () => {

    const { pokemon, score, chances, dispatch, toggle, updateLavel, correctAnswer, wrongAnswer, timer } = useContext(PokeContext)



    const getPokeData = async () => {
        const data = await FetchPokeData()


        setTimeout(() => {

            dispatch({
                type: "GET_POKE_DATA",
                payload: data
            })

        }, 1000);




    }

    useEffect(() => {
        getPokeData()
    }, [score, chances])


    if (score === 1000) {
        return (
            <div className='border border-gray-300 rounded-sm mt-4 p-5 '>
                <div className="flex justify-between mb-4">
                    <h1 className="text-green-500">Correct Answers : {correctAnswer}</h1>
                    <h1 className="text-red-500">Wrong Answers : {wrongAnswer}</h1>
                </div>

                <h1 className="text-green-500 font-bold text-center text-center">You Have Won The Game</h1>
            </div>
        )
    }

    if (chances === 0) {

        return (
            <div className='border border-gray-300 rounded-sm mt-4 p-5 flex justify-center '>
                <div className=" w-100">
                    <div className="flex justify-between space-item-4 mb-4">
                        <h1 className="text-green-500">Correct Answers : {correctAnswer}</h1>
                        <h1 className="text-red-500">Wrong Answers : {wrongAnswer}</h1>
                    </div>

                    <div>
                         
                         <h1 className="text-red-500 font-bold text-center text-center pt-3">You Have Lost The Game</h1>
                    </div>

                   
                </div>

            </div>
        )
    }

    if (!pokemon) {
        return (
            <div className='border border-gray-300 rounded-sm mt-4 p-5 flex justify-center'>
                <img className='h-50 md:h-65 ' src="https://cdn.dribbble.com/userupload/21183270/file/original-bd720cc572516fcc161d74534730b696.gif" alt="Pokemon" />
            </div>
        )
    }

    return (
        <main className='my-5'>
            <h1 className='text-xl text-center font-bold'>Who's That Pokemon?</h1>
            <div className='border border-gray-300 rounded-sm mt-4 p-5 flex justify-center'>
                <img className={toggle ? 'h-50 md:h-65 ' : `h-50 md:h-65 ${updateLavel === "hard" ? ' brightness-0' : updateLavel === "medium" ? 'brightness-15' : 'brightness-30'} } `} src={pokemon?.imageUrl} alt="Pokemon" />
            </div>
        </main>
    )
}

export default Card