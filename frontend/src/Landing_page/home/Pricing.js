import React from 'react';

function Pricing() {
    return ( 
        <div className='container'>
            <div className='row'>
                <div className='col-4'>
                    <h1 className='fs-2'>Unbeatable pricing</h1>
                    <p>We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
                    <a href='' style={{textDecoration:"none"}}>See pricing <i class="fa-solid fa-arrow-right"></i></a>
                </div>
                <div className='col-2'></div>
                <div className='col-6 mb-5'>
                    <div className='row text-center'>
                        <div className='col p-3 border'>
                            <img src="media/images/0.svg" style={{width:"25%",display:"inline"}}/>
                            <p> Free account<br></br> opening</p>
                        </div>
                        <div className='col p-3 border'>
                            <img src="media/images/20.svg" style={{width:"25%",display:"inline"}}/>
                            <p> Intraday and<br></br> F&O</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
     );
}

export default Pricing;