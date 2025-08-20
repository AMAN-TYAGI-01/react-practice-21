import { useState } from "react"

function Psw(){
    const[password,setpassword]=useState()
    function btn(){
        let psw1=Math.random().toString(36).slice()
    }
    return(<>

    <h1>password</h1>
    <button onClick={btn}>click</button>
    
    </>)
}
export default Psw