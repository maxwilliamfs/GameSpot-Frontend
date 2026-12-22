import GameCard from '../../components/GameCard/GameCard'
import { useEffect } from 'react'
import './Home.css'

function Home(){
    useEffect(() => {
            async function getGame() {
                try{
                    const response = await fetch('http://localhost:8000/games/redemption')
                    const dados = await response.json()
                    console.log(dados)
                } catch(erro) {
                    console.error(erro)
                }
            }
            getGame()
            },[])
    return(
        <main className='home-page'>
        </main>
    )
}

export default Home 