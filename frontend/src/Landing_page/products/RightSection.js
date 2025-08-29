import React from 'react';

function RightSection({imageURL, productName, productDescription, tryDemo}) {
    return ( 
        <div className='container '>
            <div className='row '>
                <div className='col-6 py-5 my-5'>
                    <h1 className='mt-5 pt-5'>{productName}</h1>
                    <p className='mt-4'>{productDescription}</p>
                    <div className='mt-3'>
                        <a href={tryDemo} style={{textDecoration:"none",fontWeight:"500",color:"#387ed1"}}>{tryDemo} <i class="fa-solid fa-arrow-right"></i></a>
                    </div>
                </div>
                <div className='col-6 pb-5'>
                    <img src={imageURL} />
                </div>
            </div>
        </div>
     );
}

export default RightSection;