
import './App.css'
import Counter from './counter';
import Batsman from './Batsman';

function App() {
   
  // click korar jonno
  function handleClick (){
    alert('I am Clicked')
  }

  const handleClick2 = ()=>{
     alert('Clicked 3')
  }

  return (
    <>
      <h1>Vite + React</h1>
      <Batsman></Batsman>
      <Counter></Counter>
      <button onClick={handleClick}>Click Me</button>

      <button onClick={handleClick2}>Click Me 2</button>
    </>
  )
}

export default App
