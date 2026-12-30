import './Login.css'

function Login(){
    return(
        <main className='login-page'>
            <div className='login-box'>
                <h1>GameSpot Login</h1>
                <form className='login-form'>
                    <div className='input-group'>
                        <input id='username' placeholder='Usuario'/>
                    </div>
                    <div className='input-group'>
                        <input id='password' type='password' placeholder='Senha'/>
                    </div>
                </form>
                <button className='login-button'> Logar</button>
            </div>
        </main>
        
    )
}

export default Login