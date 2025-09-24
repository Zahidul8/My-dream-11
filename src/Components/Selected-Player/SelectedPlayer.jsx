import React from 'react';
import PurchasedPlayers from '../PurchasedPlayers/PurchasedPlayers';

const SelectedPlayer = ({purchasedPlayer, handleRemove, handleToggle}) => {
   
    
    return (
        <div>

            {
                purchasedPlayer.map((player, index)=> <PurchasedPlayers 
                handleRemove = {handleRemove}
                key={index}
                player = {player}
                ></PurchasedPlayers> )
            }

             <button onClick={() => {
              handleToggle(true)
            }} className='btn join-item bg-[#E7FE29] mt-8' >Add More Player</button>
    
           
        </div>
    );
};

export default SelectedPlayer;