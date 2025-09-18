import React from 'react'

import Navbar from './components/Navbar'
import Card from './components/Card'
import Form from './components/Form'
import ScoreChances from './components/ScoreChances'
import ChangeLevel from './components/ChangeLevel'
import { PokeProvider } from './context/PokeContext'


const App = () => {
  return (
    <PokeProvider>

      <Navbar />

      <div className='my-5 mx-10'>

        <ChangeLevel/>
        
        <Card />


        <ScoreChances />

       <Form />
      </div>

    </PokeProvider>

  )
}

export default App

