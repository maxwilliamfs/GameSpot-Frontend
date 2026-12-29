import './GameCard.css'
import { ShoppingCartPlus } from 'lucide-react'

interface StorePrice {
    price: number
}

interface GameCardProps {
    key: string,
    title : string,
    thumb : string,
    developer : string,
    allTimeCheapestPrice : string,
    prices: {
        Steam: StorePrice
        GOG: StorePrice
        EpicGames: StorePrice
        GreenManGaming: StorePrice
    }
}

function GameCard(props: GameCardProps){
    return(
        <article className='gamecard-main'>
            <div className='gamecard-box'>
                <img className='game-image' src={props.thumb} alt={`Capa de ${props.title}`}/>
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
                            <p><strong>Steam: {props.prices.Steam.price>-1 ? `R$ ${props.prices.Steam.price}` : 'Indisponível'}</strong></p>
                            <button className='game-cart-button' disabled={props.prices.Steam.price<0}> <ShoppingCartPlus size={20} strokeWidth={2}/> </button>
                            
                        </div>
                        <div className='store'>
                            <p><strong>GOG: {props.prices.GOG.price>-1 ? `R$ ${props.prices.GOG.price}` : 'Indisponível'}</strong></p>
                            <button className='game-cart-button' disabled={props.prices.GOG.price<0}> <ShoppingCartPlus size={20} strokeWidth={2}/> </button>
                        </div>
                        <div className='store'>
                            <p><strong>Epic Games: {props.prices.EpicGames.price>-1 ? `R$ ${props.prices.EpicGames.price}` : 'Indisponível'}</strong></p>
                            <button className='game-cart-button' disabled={props.prices.EpicGames.price<0}> <ShoppingCartPlus size={20} strokeWidth={2}/> </button>
                        </div>
                        <div className='store'>
                            <p><strong>Green Man Gaming: {props.prices.GreenManGaming.price>-1 ? `R$ ${props.prices.GreenManGaming.price}` : 'Indisponível'}</strong></p>
                            <button className='game-cart-button' disabled={props.prices.GreenManGaming.price<0}> <ShoppingCartPlus size={20} strokeWidth={2}/> </button>
                        </div>
                    </div>
                </div>
            </div>
        </article>
    )
}

export default GameCard