import React from "react"; 
import image1 from './assets/image/eventimage.png';

export function Event(){
    return(
        <div>
            <div className="flex flex-row justify-start items-center">
                <img src={image1}/>
                <p cl>Swipe less, connect more—love starts here.</p>
            </div>
        </div>
    )
}