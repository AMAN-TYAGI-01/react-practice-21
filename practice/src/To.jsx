import { useState } from "react"

function To(){
    const[initial,setinitial]=useState()
    const[shw,setshw]=useState([])
    function tsk(e){
        setinitial(e.target.value)
    }

    function getinput(e){
        let store=[...shw,initial]
        setshw(store)
        setinitial("")
    }






    return(<>

    <h1>{shw}</h1>
    <input type="text" placeholder="task" onChange={tsk}  value={initial}/>
    <button onClick={getinput}>add</button>
    
    
    </>)
}
export default To