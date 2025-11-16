import React from "react";

export default function Pad(props){
    // const [on , setOn] = React.useState(props.on);
    // const handleClick=()=>{
    //     setOn(!on);
    // }
    return(
        <button 
        className={`pad ${props.on ? "on" : ""}`}
        style={{backgroundColor : props.color}}
        onClick={()=>props.handleClick(props.id)}
        >
            
        </button>
    )
}