import React from 'react';
import Sidebar from '../Sidebar/Sidebar';
import Header from '../Header/Header';
import Activation from '../Activation/Activation';
import { Outlet } from 'react-router';

const Root = () => {
    
    return (
        <div>
            <div className='flex  bg-black text-white '>
                <Sidebar></Sidebar>
               
                    <Header></Header>

            
                
                <Activation ></Activation>
            </div>
            
        </div>
    );
};

export default Root;