import './Login.css'
import { useState } from 'react'

function Login(){
    const [email,setEmail] = useState('')
    const [password,setPassword] = useState('')

    async function verifyLogin(){
        try{
            const response = await fetch('http://localhost:8000/auth/loginOAuth2', {
                method: 'POST',
                body: new URLSearchParams({
                    username:email,
                    password:password
                })
            })
            const data = await response.json()
            localStorage.setItem("access_token",data.access_token)
            localStorage.setItem("refresh_token",data.refresh_token)
        } catch (error) {
            console.error(error)
        }
    
    }

    return(
        <main className='login-page'>
            <div className='login-box'>
                <h1>GameSpot Login</h1>
                <form className='login-form'>
                    <div className='input-group'>
                        <input id='email' value={email} onChange={(e) => setEmail(e.target.value)} placeholder='Email'/>
                    </div>
                    <div className='input-group'>
                        <input id='password' value={password} onChange={(e) => setPassword(e.target.value)} type='password' placeholder='Senha'/>
                    </div>
                </form>
                <button className='login-button' onClick={verifyLogin}> Logar</button>
            </div>
        </main>
        
    )
}

export default Login