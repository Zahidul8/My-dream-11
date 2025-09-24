
import { Suspense, useState } from 'react'
 import { ToastContainer, toast } from 'react-toastify';
import './App.css'
import AvailablePlayer from './Components/Available-Player/AvailablePlayer'
import Banner from './Components/Banner/Banner'
import Navbar from './Components/Navbar/Navbar'
import SelectedPlayer from './Components/Selected-Player/SelectedPlayer'
import Footer from './Components/Footer/Footer';

const fetchPlayer = fetch('/player.json').then(res => res.json())

function App() {

  const [toggle, setToggle] = useState(true);
  const handleToggle = (value) => {
    setToggle(value);
  }

  const [availableBalance, setAvailableBalance] = useState(1000000);
  const [purchasedPlayer, setPurchsdedPlayer] = useState([]);
  const handleBalance = (player) => {

    if (availableBalance < player.price) {
      toast('You do not have enough money', {
      position: 'top-center',
    });
      return;
    }
    if (purchasedPlayer.length === 6) {
      toast('You have already 6 players', {
      position: 'top-center',
    });
      return;
      
    }
    const newBalance = availableBalance - player.price;
    setAvailableBalance(newBalance);

    const newPurchasedPlayer = [...purchasedPlayer, player];
    setPurchsdedPlayer(newPurchasedPlayer);
  }

  const handleRemove = (player) => {
    const newRemovedArr = purchasedPlayer.filter((ply) => player.playerName !== ply.playerName );
    setPurchsdedPlayer(newRemovedArr);
    setAvailableBalance(availableBalance + player.price);
    
    
  }
  

  return (
    <>
      <div className='max-w-[1320px] mx-auto'>
        <Navbar availableBalance={availableBalance}></Navbar>
        <Banner></Banner>

        <div className='flex flex-col gap-3 md:flex-row justify-between items-center'>
          <h2 className='text-[28px] font-bold '>{toggle? 'Available Players': `Selected Players(${purchasedPlayer.length}/6)`}</h2>
          <div className="join">
            <button onClick={() => {
              handleToggle(true)
            }} className={`btn join-item ${toggle && 'bg-[#E7FE29]'}`} >Available</button>
            <button onClick={() => {
              handleToggle(false)
            }} className={`btn join-item ${toggle || 'bg-[#E7FE29]'}`}>Selected ({purchasedPlayer.length})</button>
          </div>
        </div>

        {
          toggle?     <Suspense fallback={<span className="loading loading-spinner loading-xl block mx-auto"></span>}>
          <AvailablePlayer purchasedPlayer = {purchasedPlayer} availableBalance = {availableBalance} handleBalance={handleBalance} fetchPlayer={fetchPlayer}></AvailablePlayer>

      </Suspense> : <SelectedPlayer handleToggle = {handleToggle} handleRemove = {handleRemove} purchasedPlayer= {purchasedPlayer}></SelectedPlayer>
        }

      

      </div>

        <Footer></Footer>

         <ToastContainer />
    </>
  )
}

export default App
