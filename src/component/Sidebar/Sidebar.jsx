import { Bell, DiamondPlus, House,LayoutDashboard,Search, Send, ShieldEllipsis, Video } from 'lucide-react';
import React from 'react';
import profil from '../../assets/profile.png'

const Sidebar = () => {
    return (
        <div className='w-1/4 border-r-2 border-blue-500 fixed left-0 top-0 h-screen '>
            <div className='ml-5'>
                <h1 className='text-2xl  font-bold'>𝐼𝓃𝓈𝓉𝓇𝒶𝑔𝓇𝒶𝓂</h1>
                <h1 className='flex gap-3 text-2xl mt-3 font-bold'><House></House> Home</h1>
                <h1 className='flex gap-3 text-1xl mt-3 font-semibold'><Search></Search> Search</h1>
                <h1 className='flex gap-3 text-1xl mt-3 font-semibold'><ShieldEllipsis></ShieldEllipsis> Explore</h1>
                <h1 className='flex gap-3 text-1xl mt-3 font-semibold'><Video></Video> Reels</h1>
                <h1 className='flex gap-3 text-1xl mt-3 font-semibold'><Send></Send> Message</h1>
                <h1 className='flex gap-3 text-1xl mt-3 font-semibold'><Bell></Bell> Notification</h1>
                <h1 className='flex gap-3 text-1xl mt-3 font-semibold'><DiamondPlus></DiamondPlus> Create</h1>
                <h1 className='flex gap-3 text-1xl mt-3 font-semibold'><LayoutDashboard></LayoutDashboard> Dashboard</h1>
                <h1 className='flex gap-3 text-1xl mt-3 font-semibold'><img className='w-7 h-7' src={profil} alt="" /> Profile</h1>


            </div>
            
        </div>
    );
};

export default Sidebar;