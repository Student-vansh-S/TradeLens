import React from 'react';

function Hero() {
    return ( 
        <div className='container'>
            <div className='row border-bottom p-5 mt-5 text-center'>
                <h1 className='fs-2 fw-normal'>Charges</h1>
                <p className='text-muted fs-5 fw-lighter mt-2'>List of all charges and taxes</p>
            </div>
            <div className='row p-5 mt-5'>
                <div className='col-4 p-4'>
                    <img src="media/images/pricingEquity.svg" style={{width:"80%"}}/>
                    <h2 className='fs-3'>Free equity delivery</h2>
                    <p className='mt-4 text-muted fs-6 fw-light'>All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>
                </div>
                <div className='col-4 p-4'>
                    <img src='media/images/intradayTrades.svg' style={{width:"80%"}}/>
                    <h2 className='fs-3'>Intraday and F&O trades</h2>
                    <p className='mt-4 text-muted fw-light'>Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>
                </div>
                <div className='col-4 p-4'>
                    <img src="media/images/pricingEquity.svg" style={{width:"80%"}}/>
                    <h2 className='fs-3'>Free direct MF</h2>
                    <p className='mt-4 text-muted fw-light'>All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p>
                </div>
            </div>
        </div>
     );
}

export default Hero;