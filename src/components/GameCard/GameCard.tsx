import './GameCard.css'

function GameCard(){
    return(
        <article className='gamecard-main'>
            <div className='gamecard-box'>
                <img className='game-image' src="https://cdn.fanatical.com/production/product/400x225/105f34ca-7757-47ad-953e-7df7f016741e.jpeg" alt="Capa" />
                <div className='gamecard-informations'>
                    <h2 className='title'>Lego Batman</h2>
                    <p className='developer'>Desenvolvedora: Lego Corporation</p>
                    <p className='all-time-cheapest-price'>Menor Preco ja registrado: 15 Reais</p>
                    <p className='stores'>Lojas: Steam, EpicGames</p>
                </div>
            </div>
        </article>
    )
}

export default GameCard