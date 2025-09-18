import  { useContext } from 'react'
import pokemonIcon from "../assets/pokemonIcon.png"
import PokeContext from '../context/PokeContext'

const ScoreChances = () => {

    const {chances, score} = useContext(PokeContext)

    return (
        <div className=' my-5 flex justify-between'>
            <div>
                <h1 className='font-bold text-gray-500 md:text-xl'>Score: {score}</h1>

            </div>
            
            <div className='flex space-x-2'>
                {
                    chances === 3 ? <><img className='h-5' src={pokemonIcon} alt="" />
                        <img className='h-5' src={pokemonIcon} alt="" />
                         <img className='h-5' src={pokemonIcon} alt="" /></> : chances === 2 ? <>
                            <img className='h-5' src={pokemonIcon} alt="" />
                            <img className='h-5' src={pokemonIcon} alt="" /> </>
                        : chances === 1 ? <> <img className='h-5' src={pokemonIcon} alt="" /> </> : <>
                        </>
                }
            </div>
        </div>
    )
}

export default ScoreChances