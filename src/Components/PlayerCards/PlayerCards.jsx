import React, { useState } from 'react';
import userLogo from '../../assets/user-1.png';
import flagLogo from '../../assets/report-1.png';

const PlayerCards = ({player,handleBalance, availableBalance, purchasedPlayer}) => {
       const {playerImage, playerName,playerCountry, battingStyle, bowlingStyle, playingRole, price, rating } = player;

       const [isSelected, setIsSelected] = useState(false);
       const handleSelected = () => {

        if (availableBalance < player.price || purchasedPlayer.length === 6) {
            return;
        }
       
        setIsSelected(true);
       }
    
    return (
        <div className="card bg-base-100 shadow-sm p-6 mt-8">
  <figure>
    <img className='rounded-[16px] w-full h-[250px] object-cover'
      src={playerImage}
      alt="Player image" />
  </figure>
  <div className=" mt-[25px] space-y-3">
   <div className='flex items-center gap-2'>
     <img src={userLogo} alt="" />
    <h2 className="card-title text-[20px] font-semibold">{playerName}</h2>
   </div>
   <div className='flex items-center justify-between pb-3 border-b-1 border-gray-300'>
    <div className='flex items-center gap-2'>
        <img src={flagLogo} alt="" />
        <h2>{playerCountry}</h2>
    </div>
    <button className='btn '>{playingRole}</button>
   </div>
   <h1 className='font-bold'>Rating: {rating} </h1>
   <div className='flex justify-between items-center'>
    <h1 className='font-bold'>{battingStyle}</h1>
    <h1 className='font-bold'>{bowlingStyle}</h1>
   </div>
    <div className="card-actions flex justify-between items-center">
    <h2 className='font-bold'>Price: ${price}</h2>
      <button disabled = {isSelected && true} onClick={() => {
        handleSelected();
        handleBalance(player);

      }
      } className="btn btn-success">{isSelected? 'Selected': 'Choose Player'}</button>
    </div>
  </div>
</div>
    );
};

export default PlayerCards;