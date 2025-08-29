import React from 'react';

function LeftSection({imageURL, productName, productDescription, tryDemo, learnMore, googlePlay, appStore}) {
    return ( 
        <div className='container'>
            <div className='row'>
                <div className='col-6 p-5'>
                    <img src={imageURL} />
                </div>
                <div className='col-6 p-5 mt-4'>
                    <h1>{productName}</h1>
                    <p className='mt-3'>{productDescription}</p>
                    <div className='mt-4'>
                        <a href={tryDemo} style={{textDecoration:"none",fontWeight:"500",color:"#387ed1"}}>Try Demo <i class="fa-solid fa-arrow-right"></i></a>
                        <a href={learnMore} style={{textDecoration:"none",marginLeft:"60px",fontWeight:"500",color:"#387ed1"}}>Learn more <i class="fa-solid fa-arrow-right"></i></a>
                    </div>
                    <div className='mt-4'>
                        <a href={googlePlay}><img src='media/images/googlePlayBadge.svg'/></a>
                        <a href={appStore} style={{marginLeft:"50px"}}><img src='media/images/appstoreBadge.svg'/></a>
                    </div>
                </div>
            </div>
        </div>
     );
}

export default LeftSection;