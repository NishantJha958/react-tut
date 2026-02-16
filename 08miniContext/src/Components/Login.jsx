import react,{useState,useContext} from 'react'
import UserContext from '../Context/UserContext'
function Login(){
const [username,setUsername]=useState('')
const [password,setPassword]=useState('')
//useContext helps to fetch the value/data from the context or the UserContext js file
const {setUser}=useContext(UserContext)//this setuser comes from the UserContect file
//in which we created the [user,setUser] state,for user data we could take  user
//but to add some data we will take the setUser 
    const handleSubmit=(e)=>{
        e.preventDefault()
        //toh thats basically data kaise bhejna hai, toh humne setUser ko call kiya aur usme username aur password ko as an object pass kar diya
        setUser({username,password})//we are setting the user data in the UserContext file using setUser and passing the username and password as an object
    }   
    return(
        <div>
            <h1>Login</h1>
<input type="text"
value={username}
onChange={(e)=>setUsername(e.target.value)}
 placeholder='username'/>
<input type="text"
value={password}
onChange={(e)=>setPassword(e.target.value)}
placeholder='password'/>
<button onClick={handleSubmit}>Submit</button>
            </div>
    )
}

export default Login