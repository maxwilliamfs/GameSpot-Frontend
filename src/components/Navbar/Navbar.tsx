import './Navbar.css'
import {CircleUserRound} from 'lucide-react'
import { ShoppingCart } from 'lucide-react'
import { Search } from 'lucide-react'
import gameSpotTitle from '../../assets/images/GameSpot_title.png'

function Navbar(){
    return(
        <main className="navbar-page">
            <div className="navbar-box">
                <img className="title-logo" src={gameSpotTitle} alt="Gamespot logo" />
                <div className='navbar-options'>
                    <div className='profile-options'>
                        <button className='profile-button'>
                            <CircleUserRound size={60}/>
                            <h3 className='profile-text'>Conta</h3>
                        </button>
                    </div>
                    <div className='search-options'>
                        <input className="input-search" placeholder="Busque por Jogos"/>
                        <button className='search-button'>
                            <Search size={40}/>
                        </button>
                    </div>
                    <div className='cart-options'>
                        <button className='cart-button'>
                            <ShoppingCart size={60}/>
                            <h3 className='cart-text'>Carrinho</h3>
                        </button>
                    </div>
                </div>
            </div>
        </main>
    )
}

export default Navbar