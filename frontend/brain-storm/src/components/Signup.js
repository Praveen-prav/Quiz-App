import React, {useState} from "react";
import { useNavigate } from 'react-router-dom';
import '../styles/Signup.css'

export default function SignUp(){

    const navigate = useNavigate()
    const [userName, setUserName] = useState('')
    const [psswd, setPsswd] = useState('')
    const [email, setEmail] = useState('')
    const [confirmPsswd, setConfirmPsswd] = useState('')

    const handleSignUp = async (e) => {
        e.preventDefault() 

        if(psswd !== confirmPsswd){
            const ele = document.getElementById('confirm')
            const newEle = document.createElement('p')
            newEle.style.color = 'red'
            newEle.textContent = 'Password does not match'
            ele.parentNode.insertBefore(newEle, ele)
        }

        else {
            const newPerson = {userName, psswd, email}
            const response = await fetch('http://localhost:8000/create-user', {
                method: 'POST',
                headers: {
                    'Content-Type' : 'application/json'
                },
                body: JSON.stringify(newPerson)
            })

            const data = await response.json()
            if(response.status === 302){
                alert(data.message)
            }
            else if(response.status === 201){
                alert(data.message)
                navigate('/login')
            }   

            
        }
    }

    return (
        <div className="signup-container-1">
            <div className="signup-container-2">
                <h1 className="signup-title">Brain Storm</h1>
                <form className="signup-form" onSubmit={handleSignUp}>
                    <input className='signup-input' id="uname" type='text' placeholder='User name' value={userName} onChange={(e) => setUserName(e.target.value)}></input>
                    <input className='signup-input' type='text' placeholder='Email' value={email} onChange={(e) => setEmail(e.target.value)}></input>
                    <input className='signup-input' type='password' placeholder='Password' value={psswd} onChange={(e) => setPsswd(e.target.value)}></input>
                    <input className='signup-input' id="confirm" type='password' placeholder='Confirm password' value={confirmPsswd} onChange={(e) => setConfirmPsswd(e.target.value)}></input>
                    <button id='signup-button'>
                        Sign Up
                    </button>
                </form>
            </div>
        </div>
    )
}