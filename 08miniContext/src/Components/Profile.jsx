import React,{useContext} from 'react'
import UserContext from '../Context/UserContext'

function Profile(){
    const {user} = useContext(UserContext) // this user comes from the UserContext file

    if(!user){
        return (
            <div>
                <h1>Profile</h1>
                <p>Please login to view your profile</p>
            </div>
        )
    }

    return (
        <div>
            <h1>Profile</h1>
            <p>Welcome, {user.username}!</p>
        </div>
    )
}

export default Profile