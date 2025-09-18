import React, { useContext, useState } from 'react'
import PokeContext from '../context/PokeContext'

const ChangeLevel = () => {

    const [level, setLavel ] = useState("")

    const {dispatch, updateLavel} = useContext(PokeContext)

    const handleChangeLevel = (e) => {
        const newLavel = e.target.value
        setLavel(newLavel)

        dispatch({
            type: "UPDATE_LAVEL",
            payload: newLavel
        })
    }

    console.log(updateLavel)

  return (
    <select value={level} onChange={handleChangeLevel} className='border p-1 rounded-sm flex justify-self-end  '>
        <option value="easy">Easy</option>
        <option value="medium">Medium</option>
        <option value="hard">Hard</option>
    </select>
  )
}

export default ChangeLevel