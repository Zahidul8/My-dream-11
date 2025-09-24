import React from 'react';
import './PurchasedPlayers.css';
import deleteBtn from '../../assets/Frame.png'

const PurchasedPlayers = ({player, handleRemove}) => {

    const { playerName, playerImage, playingRole} = player;
    
    return (
        <div className='border border-gray-300 p-6 rounded-[16px] mt-6 flex justify-between items-center'>
          <div className=' flex items-center gap-6'>
            <img className='w-[80px] h-[80px] rounded-[16px] object-cover' src={playerImage} alt="" />
            <div>
            <h2 className='player-font-size font-semibold'>{playerName}</h2>
            <p>{playingRole}</p>
            </div>

          </div>

          <button onClick={() => {
            handleRemove(player);
          }} className='btn'><img src={deleteBtn} alt="" /></button>
        </div>
    );
};

export default PurchasedPlayers;