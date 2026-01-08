import {mint} from "./web3Service";
import { useState} from 'react';
import ReCAPTCHA from "react-google-recaptcha";


const getnextMint = () => {
  const nextMint = localStorage.getItem("nextMint");
  if (!nextMint) return "";
  const date = new Date(Number(nextMint));
  return date.toLocaleDateString() + " " + date.toLocaleTimeString();

};

  


function App() {""

  const [message, setMessage] = useState("");
  const [captcha, setcaptcha] = useState("");


  function onclickBtn(){
    if(captcha){
      setMessage("Processing transaction...");
      mint()
        .then((tx) => setMessage(`Your token were sent to ${localStorage.getItem("wallet")}  TX: ${tx}`))
        .catch((err) => setMessage(`Transaction failed: ${err.message} Next Available : ${getnextMint()} `));
        setcaptcha("");
  }
  
    else{
      setMessage("Please complete the reCAPTCHA");
    }
  }
  return (
    <>
      <div className="cover-container d-flex w-100 h-100 p-3 mx-auto flex-column">
    
    <header className="mb-auto">
        <div>
            <h3 className="float-md-start mb-0">ProtoCoin Faucet</h3>
            <nav className="nav nav-masthead justify-content-center float-md-end">
                <a className="nav-link fw-bold py-1 px-0 active" aria-current="page" href="#">Home</a>
                <a className="nav-link fw-bold py-1 px-0" href="#">About</a>
                
            </nav>
        </div>
    </header>
    
    <main className="px-3">
        <h1>Get your CoinFaucet</h1>
        <p className="lead">Once a day, earn 10.000 CFT for free just connecting your metamask below</p>
        <p className="lead">
            <a href="#" onClick ={onclickBtn}   className="btn btn-lg btn-light fw-bold border-white bg-white">
              <img src ="/assets/metamask.svg" alt ="Metamask logo " width = {48}/>
                Get Tokens</a>
        </p>
        <div
          style = {{ display: ' inline-flex'}}>
          <ReCAPTCHA
            sitekey= {`${import.meta.env.VITE_CHAVE_RECAPTCHA}`}
            onChange= {value => setcaptcha( value || "")}
            
          />
        </div>


        <p className="lead">{message}</p>
    </main>
    
    <footer className="mt-auto text-white-50">
        <p>Built by <a  className="text-white">Henrique Berger</a></p>
       </footer>
    
      </div>  
    </>
  )
}

export default App
