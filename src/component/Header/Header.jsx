import React from 'react';
import NabVar from './NabVar';

const datapromise=fetch('data.json').then(res=>res.json());

const Header = () => {
    return (
        <div className='w-2/4  mx-auto ml-[25%] overflow-y-auto h-screen scroll-smooth'>
            <NabVar datapromise={datapromise}></NabVar>
            
        </div>
    );
};

export default Header;