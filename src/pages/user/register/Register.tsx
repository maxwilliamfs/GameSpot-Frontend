import './Register.css'
import { useState } from 'react'

function register(){
    const [username,setUsername] = useState('')
    const [email,setEmail] = useState('')
    const [password,setPassword] = useState('')
    const [confirmPassword,setConfirmPassword] = useState('')

    async function verifyRegister() {
        try{
            const response = await fetch('http://localhost:8000/auth/create_account', {
                method: 'POST',
                body: new URLSearchParams({
                    username:email,
                    name:username,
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
        <main className='register-page'>
            <div className='register-box'>
                <h1>Cadastro GameSpot</h1>
                <form className='register-form'>
                    <div className='input-group'>
                        <input id='username' placeholder='Usuario' value={username} onChange={(e) => setUsername(e.target.value)}/>
                    </div>
                    <div className='input-group'>
                        <input id='email' placeholder='Email' value={email} onChange={(e) => setEmail(e.target.value)}/>
                    </div>
                    <div className='input-group'>
                        <input id='password' type='password' placeholder='Senha' value={password} onChange={(e) => setPassword(e.target.value)}/>
                    </div>
                    <div className='input-group'>
                        <input id='confirm-password' type='password' placeholder='Confirme sua senha' value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}/>
                    </div>
                </form>
                <button className='register-button' onClick={verifyRegister}> Cadastrar</button>
            </div>
        </main>
    )
}

export default register