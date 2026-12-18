import './Navbar.css'

function Navbar(){
    return(
        <main className="navbar-page">
            <div className="navbar-box">
                <h1>GameSpot</h1>
                <div className='navbar-options'>
                    <h2>Conta</h2>
                    <input id="search" placeholder="Busque por Jogos"/>
                    <h2>Carrinho</h2>
                </div>
            </div>
        </main>
    )
}

export default Navbar