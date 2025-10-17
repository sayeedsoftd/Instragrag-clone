import { Bookmark, Ellipsis, Heart, MessageCircle, Send, Smile } from 'lucide-react';
import React from 'react';

const Display = ({item}) => {
    //console.log(item);
    
    const {id,name,profile_image,thumbnail}= item;

   
   
    
     
    return (
        <div>
            <div className='flex items-center justify-between'>
                <div className='flex text-white items-center'>
                    <img src={profile_image} alt=""
                     className="w-15 h-15 object-cover rounded-full 
                      border-2 border-green-500 p-1 m-4" />
                    <h2 className='ml-3'>{name}</h2>
                </div>
                <div><h2 className='mr-4'><Ellipsis></Ellipsis></h2></div>
            </div>
            <div>
                <img className='w-5xl p-5  ' src={thumbnail} alt="" />
            </div>
            <div className='flex justify-between items-center px-5'>
                <div className='flex gap-3 px-5'>
                    <h2><Heart></Heart></h2>
                    <h2><MessageCircle></MessageCircle></h2>
                    <h2><Send></Send></h2>
                </div>
                <div><h2><Bookmark ></Bookmark ></h2></div>
            </div>
            <div className='flex items-center justify-between p-5'>
                <div><input className='p-5' type="text" placeholder='Add a comment' name="" id="" /></div>
                <div><h2><Smile></Smile></h2></div>
            </div>
            
            <div>
                <div className="border-t-2 border-white mx-5"></div>

            </div>
        </div>
    );
};

export default Display;