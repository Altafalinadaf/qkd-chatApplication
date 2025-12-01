import React from "react";

const CryptoView: React.FC = () => {
  const [log, setLog] = React.useState<string[]>([]);

  React.useEffect(() => {
    const originalLog = console.log;
    console.log = (...args:any)=>{
      setLog(l=>[...l,args.join(" ")]);
      originalLog(...args);
    };
  }, []);

  return (
    <div className="p-4 bg-black text-white h-screen overflow-y-auto">
      <h2 className="text-xl font-bold mb-3">Encryption / Decryption Logs 🔐</h2>
      {log.map((l,i)=><p key={i} className="text-xs font-mono border-b border-gray-800 py-1">{l}</p>)}
    </div>
  );
};

export default CryptoView;
