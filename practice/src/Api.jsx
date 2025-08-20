import axios from "axios"
import { useEffect, useState } from "react"

function Api(){
    const[frmdata,setfrmdata]=useState([])
    const[show,setshow]=useState([])
    const[edit,setedit]=useState([])
    function datainsert(e){
        const{name,value}=e.target
        setfrmdata({...frmdata,[name]:value})
    }

    function datasubmit(e){
        axios.post('http://localhost:3000/Practice',frmdata)
        .then(alert("data insert successfully"))
    }

    useEffect((e)=>{
        axios.get('http://localhost:3000/Practice')
        .then(res=>{
            setshow(res.data)
        })

    })
    function del(id){
        axios.delete(`http://localhost:3000/Practice/${id}`)
        .then(alert("data delete successfully"))
    }

    function editdata(e){
        const{name,value}=e.target
        setedit({...edit,[name]:value})
    }
    function finaledit(e){
        axios.put(`http://localhost:3000/Practice/${edit.id}`,edit)
        .then(alert('data edit successfully'))
    }

    return(<>
    <table border='3'>
        <tr>
            <th>id</th>
            <th>name</th>
            <th>age</th>
            <th>city</th>
            <th>contact</th>
            <th>delete</th>
            <th>edit</th>
        </tr>
        {
            show.map((e)=>{
                return(<>
                <tr>
                    <td>{e.id}</td>
                    <td>{e.name}</td>
                    <td>{e.age}</td>
                    <td>{e.city}</td>
                    <td>{e.contact}</td>
                    <td><button onClick={()=>del(e.id)}>delete</button></td>
                    <td><button onClick={()=>setedit(e)}>edit</button></td>
                </tr>
                </>)
            })
        }
    </table>
    <h1>insert form</h1>
    <form onSubmit={datasubmit}>
        <input type="text" name="name"  placeholder="name" onChange={datainsert} />
        <input type="text" name="city"  placeholder="city" onChange={datainsert} />
        <input type="number" name="age" placeholder="age" onChange={datainsert} />
        <input type="number" name="contact"  placeholder="contact" onChange={datainsert} />
        <input type="submit" />

    </form>

    <h1>edit data</h1>
    <form onSubmit={finaledit}>
        <input type="text" name="name" value={edit.name} placeholder="name" onChange={editdata} />
        <input type="text" name="city" value={edit.city} placeholder="city" onChange={editdata} />
        <input type="number" name="age" value={edit.age}  placeholder="age" onChange={editdata} />
        <input type="number" name="contact" value={edit.contact}  placeholder="contact" onChange={editdata} />
        <input type="submit"/>
    </form>
    
    </>)
}
export default Api