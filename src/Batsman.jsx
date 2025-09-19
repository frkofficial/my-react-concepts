import { useState } from "react"


export default function Batsman(){
   
    const [runs, setRuns]= useState(0)

    // eta arrow function howa lagbe
    const handleSingles = ()=>{
        const updatedRun = runs + 1;
        setRuns (updatedRun)

    }

    const handleSix = () => {
        consonClick={handleSix} updatedRun = runs + 6
        setRuns(updatedRun)
    }

    const handleFour = ()=> {
        const updatedRun = runs + 4;
        setRuns(updatedRun)
    }

    return(
        <div>
            <h3>Player:</h3>
            {
                runs> 50 && <p>You Score: 50</p>
            }
            <h1>Score:{runs} </h1>
            <button onClick={handleSingles}>Singles</button>
            <button onClick={handleFour} >Four</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )
}