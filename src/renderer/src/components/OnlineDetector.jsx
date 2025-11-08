import  { useEffect, useState } from "react";


function OnlineDetector () {

    const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {

    window.networkAPI.onStatusChange((status) => {
      setIsOnline(status);
    });

  
    const checkMainProcess = async () => {
      const result = await window.networkAPI.checkNetwork();
      setIsOnline(result);
    };
    checkMainProcess();
  }, []);

return (
    <>
       
         <p> {isOnline ? "🟢 You are Online" : "🔴 You are Offline"} </p>
    </>
)
}

export default OnlineDetector;