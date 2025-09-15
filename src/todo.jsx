// export default function ToDo({task}){
//       return(
//         <li>Task : {task} </li>
//       )
// }

// export default function ToDo({task, isDone, time = 0}){
//    if(isDone === true){
//     return <li>Done: {task} Duaration : {time}</li>
//    } else{
//        return(
//         <li>Pending: {task}</li>
//        )
//    }
// }

// Conditional Rendaring
// Ternary Operator
// Condition ? true : false

// export default function Todo({task, isDone, time}){
//      return isDone ? <li>Done: {task}</li> : <li>Pending : {task} </li>
// }

// No 4 Jdi sudhu sotto ba true ta ke dekhaite cai

// export default function Todo({task, isDone, time = 0}){
//      return isDone && <li>Done task : {task} Duaration: {time}</li>
// }

// No 5 ebar jdi sudhu mittah mane sudhu false man guloke dekhaite cai tahole || eta use korbo

// export default function Todo({task, isDone, time = 0}){
//      return isDone || <li>Pending task : {task}</li>
// }

// No 6 duita video mile jdi ei jinish ta bujhte pari j if else and ? : true false kivabe kaj kore that's all

