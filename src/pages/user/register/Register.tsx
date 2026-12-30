import './Register.css'

function register(){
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