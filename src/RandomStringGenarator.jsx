import React,{useState,useCallback,useEffect} from "react";
function RandomStringGenerator(){
    const [randomString,setRandomString]=useState("");
    const generateString= useCallback(() =>{
        const chars=
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let result="";
    for(let i=0;i<8;i++){
        result +=chars.charAt(Math.floor(Math.random()*chars.length));
    }
    setRandomString(result);},[]);
useEffect(() =>{ 
    generateString();
},[generateString]);
return(
    <div>
        <h1>Random String Genarator</h1>
        <p>{randomString}</p>
        <button onClick={generateString}>
            Generate String</button>
    </div>
);
}
export default RandomStringGenerator;