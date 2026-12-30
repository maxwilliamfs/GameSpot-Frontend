import './Register.css'
import { useState } from 'react'

function register(){
    const [username,setUsername] = useState('')
    const [email,setEmail] = useState('')
    const [password,setPassword] = useState('')
    const [confirmPassword,setConfirmPassword] = useState('')

    async function verifyRegister() {
        
    }

    return(
        <main className='register-page'>
            <div className='register-box'>
                <h1>Cadastro GameSpot</h1>
                <form className='register-form'>
                    <div className='input-group'>
                        <input id='username' placeholder='Usuario'/>
                    </div>
                    <div className='input-group'>
                        <input id='email' placeholder='Email'/>
                    </div>
                    <div className='input-group'>
                        <input id='password' type='password' placeholder='Senha'/>
                    </div>
                    <div className='input-group'>
                        <input id='confirm-password' type='password' placeholder='Confirme sua senha'/>
                    </div>
                </form>
                <button className='register-button'> Cadastrar</button>
            </div>
        </main>
    )
}

export default register