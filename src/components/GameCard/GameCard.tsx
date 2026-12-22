import './GameCard.css'
import { ShoppingCartPlus } from 'lucide-react'

interface GameCardProps {
    key: string,
    title : string,
    image_url : string,
    developer : string,
    allTimeCheapestPrice : string,
    prices : {
        steam ?: string,
        gog ?: string,
        epicGames ?: string,
        greenManGaming ?: string
    }
}

function GameCard(props: GameCardProps){
    return(
        <article className='gamecard-main'>
            <div className='gamecard-box'>
                <img className='game-image' src={props.image_url} alt={`Capa de ${props.title}`}/>
                <div className='gamecard-informations'>
                    <h2 className='title'>{props.title}</h2>
                    <div className='subinformations'>
                        <p className='developer'><strong>Desenvolvedora: {props.developer}</strong> </p>
                        <p className='all-time-cheapest-price'><strong>Menor preço ja registrado: </strong>R$ {props.allTimeCheapestPrice}</p>
                    </div>
                </div>
                <div className='prices-information'>
                    <h3><strong>Preços Atuais</strong></h3>
                    <div className='stores-information'>
                        <div className='store'>
                            <p><strong>Steam: {props.prices.steam ? `R$ ${props.prices.steam}` : 'Indisponível'}</strong></p>
                            <button className='cart-button' disabled={!props.prices.steam}> <ShoppingCartPlus size={20} strokeWidth={2}/> </button>
                            
                        </div>
                        <div className='store'>
                            <p><strong>GOG: {props.prices.gog ? `R$ ${props.prices.gog}` : 'Indisponível'}</strong></p>
                            <button className='cart-button' disabled={!props.prices.gog}> <ShoppingCartPlus size={20} strokeWidth={2}/> </button>
                        </div>
                        <div className='store'>
                            <p><strong>Epic Games: {props.prices.epicGames ? `R$ ${props.prices.epicGames}` : 'Indisponível'}</strong></p>
                            <button className='cart-button' disabled={!props.prices.epicGames}> <ShoppingCartPlus size={20} strokeWidth={2}/> </button>
                        </div>
                        <div className='store'>
                            <p><strong>Green Man Gaming: {props.prices.greenManGaming ? `R$ ${props.prices.greenManGaming}` : 'Indisponível'}</strong></p>
                            <button className='cart-button' disabled={!props.prices.greenManGaming}> <ShoppingCartPlus size={20} strokeWidth={2}/> </button>
                        </div>
                    </div>
                </div>
            </div>
        </article>
    )
}

export default GameCard