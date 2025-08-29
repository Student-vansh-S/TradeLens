import React from 'react';

function Hero() {
    return ( 
        <div style={{backgroundColor:"#F2F1F1"}}>
       <div className="container py-4" >
            {/* Top row */}
            <div className="row align-items-center">
                <div className="col-md-8">
                    <h2 className="mb-0">Support Portal</h2>
                </div>
                <div className="col-md-4 text-md-end mt-3 mt-md-0">
                    <button 
                        className="btn" 
                        style={{ backgroundColor:"#387ed1", color:"#fff" }}
                    >
                        My Tickets
                    </button>
                </div>
            </div>

            {/* Search bar */}
            <div className="row mt-5">
                <div className="col-12 position-relative">
                    {/* Search icon */}
                    <i 
                        className="fa fa-search position-absolute" 
                        style={{
                            left: "15px",
                            top: "50%",
                            transform: "translateY(-50%)",
                            color: "#888"
                        }}
                    ></i>

                    {/* Input */}
                    <input
                        type="text"
                        className="form-control ps-5"
                        placeholder="Eg: How do I open my account, How do I activate F&O..."
                        autoComplete="off"
                        style={{
                            backgroundColor: "#f6f8fa",
                            border: "none",
                            borderRadius: "6px",
                            height: "45px",
                            boxShadow: "0 1px 2px rgba(0,0,0,0.05)"
                        }}
                    />
                </div>
            </div>
       </div>
       </div>
    );
}

export default Hero;
