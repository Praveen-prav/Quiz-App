import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
// import { useState, useEffect } from 'react';
import '../styles/Login.css'


export default function Login(){
  const navigate = useNavigate()

  const [userName, setUserName] = useState('')
  const [psswd, setPsswd] = useState('')

  const submitCred = async (e) => {
    e.preventDefault()

    const userDetails = {userName, psswd}

    const response = await fetch('http://localhost:8000/user-login', {
        method: 'POST',
        headers: {
            'Content-Type' : 'application/json'
        },
        body: JSON.stringify(userDetails)
    })

    const data = await response.json()

    if(data.message){
      if(userName === 'admin'){
        navigate('/admin', {state : userName})
      }
      
      else{
        navigate('/home', {state : userName})
      }
    }
    else{
      alert('Inorrect password/User does not exists')
    }
  }

  const HandleSignUp = () => {
      navigate('/sign-up')
  }
  return (
    <div className='login-container-1'>
      <div className='login-container-2'>
        <h1 id='login-title'>Brain Storm</h1>
        <form id='credFrom' onSubmit={submitCred}>
            <input className='login-input' type='text' placeholder='User name' value={userName} onChange={(e) => setUserName(e.target.value)}></input>
            <input className='login-input' type='password' placeholder='Password' value={psswd} onChange={(e) => setPsswd(e.target.value)}></input>
            <button id='login-button'>Login</button>
        </form>
        <p id='sign-up'>Don't have an account ? <span className='signUp' onClick={HandleSignUp}>sign up</span></p>
      </div>
    </div>
  )
}