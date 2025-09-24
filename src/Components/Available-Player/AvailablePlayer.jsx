import React, { use } from 'react';
import PlayerCards from '../PlayerCards/PlayerCards';

const AvailablePlayer = ({ fetchPlayer, handleBalance, availableBalance, purchasedPlayer }) => {

    const players = use(fetchPlayer);

    return (
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>

            {
                players.map((player, index) => <PlayerCards
                    purchasedPlayer={purchasedPlayer}
                    availableBalance={availableBalance}
                    key={index}
                    handleBalance={handleBalance}
                    player={player}></PlayerCards>)
            }

        </div>
    );
};

export default AvailablePlayer;