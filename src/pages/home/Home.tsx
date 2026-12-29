import GameCard from '../../components/GameCard/GameCard'
import { useEffect, useState } from 'react'
import './Home.css'

interface StorePrice {
    price: number
}

interface Game {
    _id: string,
    title : string,
    thumb : string,
    developer : string,
    all_time_cheapest_price : string,
    prices: {
        Steam: StorePrice
        GOG: StorePrice
        EpicGames: StorePrice
        GreenManGaming: StorePrice
    }
}

function Home(){
    const [games,setGames] = useState<Game[]>([])

    useEffect(() => {
            async function getGame() {
                try{
                    const response = await fetch('http://localhost:8000/games/initial')
                    const data = await response.json()
                    
                    setGames(data)
                    console.log(data)
                } catch(erro) {
                    console.error(erro)
                }
            }
            getGame()
            },[])
    return(
        <main className='home-page'>
            {games.map((game) => (
                <GameCard 
                    key={game._id}
                    title={game.title}
                    developer={game.developer}
                    thumb={game.thumb}
                    allTimeCheapestPrice={game.all_time_cheapest_price}
                    prices={game.prices}
                />
            ))}
        </main>
    )
}

export default Home 