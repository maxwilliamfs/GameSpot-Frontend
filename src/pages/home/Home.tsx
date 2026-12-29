import GameCard from '../../components/GameCard/GameCard'
import { useEffect, useState,  } from 'react'
import './Home.css'
import { useSearchParams } from 'react-router-dom'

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
    const [searchParameters] = useSearchParams()

    useEffect(() => {
            async function getGame() {
                try{
                    const response = await fetch('http://localhost:8000/games/initial')
                    const data = await response.json()
                    setGames(data)
                } catch(error) {
                    console.error(error)
                }
            }
            getGame()
            },[])
    const parameter = searchParameters.get('q')
    useEffect(() => {
        async function searchGame() {
            try{
                let response : Response
                if (!parameter){
                    response = await fetch('http://localhost:8000/games/initial')
                } else {
                    response = await fetch(`http://localhost:8000/games/${encodeURIComponent(parameter)}`)
                }
                const data = await response.json()
                setGames(data)
            } catch (error) {
                console.error(error)
            }
        }
        searchGame()
        }, [parameter])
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