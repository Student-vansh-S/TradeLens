import React from 'react';

function Hero() {
    return ( 
        <div className='container border-bottom mb-5'>
            <div className='row text-center mt-5 p-3'>
                <h1 className='fs-2 fw-semibold'>Zerodha Products</h1>
                <p className='text-muted mt-2 fs-4' style={{ fontWeight: 400 }}>Sleek, modern, and intuitive trading platforms</p>
                <p className='mt-2 mb-5'>Check out our <a href='' style={{textDecoration:"none"}}>investment offerings <i class="fa-solid fa-arrow-right"></i></a></p>
            </div>
        </div>
     );
}

export default Hero;