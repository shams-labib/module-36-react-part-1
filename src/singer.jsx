import './App.css'

export default function singers({name, age, id}) {
    return(
        <div className='singer'>
            <h3>Name : {name}</h3>
            <p>Age : {age}</p>
            <p>Id : {id}</p>
        </div>
    )
}