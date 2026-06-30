import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify'
import api from '../utils/api';


const Login = () => {
    let navigate=useNavigate()
    let [email, setEmail] = useState('');
    let [password, setPassword] = useState('')

    let handleEmail = (e) => {
        setEmail(e.target.value)
    }
    let handlePassword = (e) => {
        setPassword(e.target.value)
    }
    let handleSubmit = (e) => {
        e.preventDefault()
        console.log(email, password)
        api.get(`/register`)
        .then((res)=>{
            console.log(res.data)

    let user=res.data.find((val)=>{
        return val.email === email && val.password 
        })
        if(user)
        {
            toast.success("Login Successfull")
            localStorage.setItem('user',JSON.stringify(user))
            setTimeout(()=>{
            navigate('/')
            }, 3000)
        } 
        else{
            toast.error("Invalid Deatails")
            }
        })
    }

    return (
        <form className="login-form"  onSubmit={handleSubmit}>
            <ToastContainer />
            <fieldset className="login-fieldset">
                <legend>Login</legend>
                <label htmlFor="email">Enter Email:</label>
                <input type="email" id='email' name='email' value={email} onChange={handleEmail} placeholder='Enter Email:' /><br /><br />

                <label htmlFor="password">Enter Password:</label>
                <input type="password" id='password' name='password' onChange={handlePassword} placeholder='Enter Password:' value={password} /><br /><br />

                <button type="submit">Submit</button>
                <button type="reset">Reset</button>
            </fieldset>
        </form>
    )
}

export default Login