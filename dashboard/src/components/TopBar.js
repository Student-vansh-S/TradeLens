import React from "react";

import Menu from "./Menu";

const TopBar = () => {
  return (
    <div className="topbar-container">
      <div className="indices-container">
        <div className="nifty">
          <p className="index">NIFTY 50</p>
          <p className="index-points">{100.2} </p>
          <p className="percent"> </p>
        </div>
        <div className="sensex">
          <p className="index">SENSEX</p>
          <p className="index-points">{100.2}</p>
          <p className="percent"></p>
        </div>
      </div>

      <Menu />
    </div>
  );
};

// export default TopBar;
// import React from "react";
// import Menu from "./Menu";

// const TopBar = () => {
//   const handleLogout = () => {
//     // Clear any saved token/session
//     localStorage.removeItem("token");

//     // Redirect to frontend signup/login page
//     window.location.href = "http://localhost:3000";
//   };

//   return (
//     <div className="topbar-container">
//       <div className="indices-container">
//         <div className="nifty">
//           <p className="index">NIFTY 50</p>
//           <p className="index-points">{100.2}</p>
//           <p className="percent"></p>
//         </div>
//         <div className="sensex">
//           <p className="index">SENSEX</p>
//           <p className="index-points">{100.2}</p>
//           <p className="percent"></p>
//         </div>
//       </div>

//       <div className="menu-logout">
//         <Menu />
//         <button 
//           onClick={handleLogout} 
//           style={{
//             marginLeft: "20px",
//             padding: "6px 12px",
//             backgroundColor: "#e74c3c",
//             color: "white",
//             border: "none",
//             borderRadius: "4px",
//             cursor: "pointer"
//           }}
//         >
//           Logout
//         </button>
//       </div>
//     </div>
//   );
// };

export default TopBar;
