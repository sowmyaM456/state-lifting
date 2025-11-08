import { useState } from "react";
import { ChildA } from "../stateLifting/ChildA";
import { ChildB } from "../stateLifting/ChildB";

export const ParentComp = () => {
  const [coin, setCoin] = useState(0);

  return (
    <div className="container text-center" style={{backgroundColor:"white",padding:"40px",borderRadius:"15px",boxShadow:"0px 4px 10px ",marginTop:"50px",width:"100%"}}>
      <h1 style={{color:"black",marginBottom:"20px"}}>🏰 The React Kingdom</h1>
      <h3 style={{color:"green",marginBottom:"40px"}}>💰 Total Coins: <span style={{color:"red"}}>{coin}</span></h3>
      <div className="d-flex justify-content-around flex-wrap ">
        <ChildA coin={coin} setCoin={setCoin} />
        <ChildB coin={coin} />
      </div>
    </div>
  );
};


