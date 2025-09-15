
import './App.css'
// import Mal from './todo.jsx'
import Actor from './Actor'
import Singer from './singer'
// const time = 50;

function App() {
 const arrays = ['salman shah', 'omar sunny', 'bapparaj', "jasim", 'hero alom']

 const singers = [
  {id: 1, name: "hero-alom", age: 50},
  {id: 2, name: "Tahsan", age: 40},
  {id: 3, name: "mahfuz", age: 60}
 ]
 

  return (
    <>
      <h1>Welcome to the React World</h1>

       {/* {
        arrays.map(actor => <Actor name={actor}></Actor> )
       } */}

       {
        singers.map(singer => <Singer key={singer.id} name={singer.name} age={singer.age} id={singer.id}></Singer>)
       }





      {/* <Mal task="Learning react" isDone={true} time={time}></Mal>
      <Mal task="Learning JS" isDone={true}></Mal>
      <Mal task="Learning Vue" isDone={false}></Mal> */}





      {/* <Students name="Joynul Abedin" Dept="Kolagach"></Students>
      <Developer name = "Mondol" tech="JS"></Developer>
      <Developer name = "shah" tech="Python"></Developer>
      <Developer name ="Majumder" tech="Vue"></Developer>
      <Player name="Tamim" Runs="5000"></Player>
      <Player name="Mushi" Runs="5000"></Player>
      <Salami event="Eid Ul Adha" Salami="10k"></Salami>
      <Salami event="Eid Ul Fitar"></Salami> */}
    </>
  )
}

function Salami({event, Salami = 0}) {
  return(
    <div className='students'>
      <h3>Salami For: {event}</h3>
      <p>Total Salami: {Salami} </p>
    </div>
  )
}

function Player({name, Runs}) {
  return (
    <div className='students'>
      <h4>Name: {name} </h4>
      <p>Runs: {Runs} </p>
    </div>
  )
}

function Developer(props) {
  return(
    <div style={{
    padding: "20px",
    border: "3px solid green",
    borderRadius: "20px"
  }}>
    <h1>Developer: {props.name}</h1>
    <p>Job Oportunity: {props.tech} </p>
  </div>
  )
}



function Students(main) {
  return (
    <div className='students'>
      <h1>Name: {main.name}</h1>
      <p>Dept: {main.Dept}</p>
    </div>
  )
}


export default App
