import { View } from 'lucide-react';
import React from 'react';
import { use } from 'react';
import Display from './Display';

const NabVar = ({datapromise}) => {

const data=use(datapromise);
//console.log(data);


    return (
        <div>

            <div className='flex  overflow-x-auto scroll-smooth  space-x-4 p-4 [&::-webkit-scrollbar]:hidden -ms-overflow-style-none [scrollbar-width:none] '>
            
             {data.map((item) => {
        const firstName = item.name.split(" ")[0];

        return (
            

          <div
            key={item.id}
            className="flex flex-col items-center space-y-2 cursor-pointer"
          >
            <div className="border-2  border-green-500 rounded-full p-1 hover:scale-110 duration-300">
              <img
                src={item.profile_image}
                alt={item.name}
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <h3
              className="text-sm font-medium text-center w-15 h-15 "
              // shows full name on hover
            >
              {firstName}
            </h3>
           
          </div>


        );

        
      })}




                

         </div>
         <div>
            {
                data.map(item=><Display key={item.id} item={item}></Display>)
            }
         </div>
          
       
        </div>
    );
};

export default NabVar; 