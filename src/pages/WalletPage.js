// import React, { useState } from "react";
// import {
//   OpenfortButton,
//   useWallets,
//   useUser,
//   useSignOut,
//   useUI,
// } from "@openfort/react";
// import openfort from "../openfortConfig";

// const WalletPage = () => {
//   const { isAuthenticated } = useUser();
//   const { wallets, exportPrivateKey } = useWallets();
//   const { signOut, isLoading: isSigningOut } = useSignOut();
//   const { openProfile, openSwitchNetworks } = useUI();
//   const [exportStatus, setExportStatus] = useState("");

//   const handleExportKey = async () => {
//     try {
//       setExportStatus("Exporting...");

//       // SDK-style export via Openfort instance
//       let privateKey;
//       if (openfort?.embeddedWallet?.exportPrivateKey) {
//         privateKey = await openfort.embeddedWallet.exportPrivateKey();
//       } else if (wallets && wallets[0]) {
//         // Fallback to hook method if SDK instance not available
//         privateKey = await exportPrivateKey(wallets[0].id);
//       } else {
//         throw new Error("No embedded wallet available");
//       }

//       await navigator.clipboard.writeText(privateKey);
//       setExportStatus("Private key exported");
//       setTimeout(() => setExportStatus(""), 2500);
//     } catch (error) {
//       setExportStatus("Export failed");
//       setTimeout(() => setExportStatus(""), 3000);
//     }
//   };

//   const handleLogout = async () => {
//     try {
//       await signOut();
//     } catch (error) {
//       try {
//         sessionStorage.clear();
//         localStorage.clear();
//       } catch (_) {}
//       window.location.reload();
//     }
//   };

//   const address = wallets && wallets[0]?.address;

//   return (
//     <div className="container mx-auto p-8">
//       <div className="max-w-xl mx-auto">
//         <div className="mb-6 text-center">
//           <h1 className="text-2xl font-semibold text-white">Wallet</h1>
//           <p className="text-sm text-gray-400">
//             Authenticate and manage your embedded wallet
//           </p>
//         </div>

//         <div className="flex justify-center mb-6">
//           <OpenfortButton />
//         </div>

//         {isAuthenticated && address && (
//           <div className="space-y-4">
//             <div className="rounded-xl border border-gray-700 bg-gray-800 p-4">
//               <div className="flex items-center justify-between">
//                 <span className="text-gray-400 text-sm">Address</span>
//                 <div className="flex items-center gap-2">
//                   <code className="text-xs text-white bg-gray-900/60 px-2 py-1 rounded">
//                     {address.slice(0, 8)}...{address.slice(-4)}
//                   </code>
//                   <button
//                     onClick={() => navigator.clipboard.writeText(address)}
//                     className="text-xs px-2 py-1 rounded bg-gray-700 hover:bg-gray-600 text-gray-100"
//                   >
//                     Copy
//                   </button>
//                 </div>
//               </div>
//             </div>

//             {/* UI Actions */}
//             <div className="rounded-xl border border-gray-700 bg-gray-800 p-4">
//               <h3 className="text-gray-400 text-sm mb-3">UI Actions</h3>
//               <div className="grid grid-cols-2 gap-2">
//                 <button
//                   onClick={openProfile}
//                   className="rounded-lg px-3 py-2 text-xs bg-blue-600 hover:bg-blue-500 text-white transition-colors"
//                 >
//                   Profile
//                 </button>
//                 <button
//                   onClick={openSwitchNetworks}
//                   className="rounded-lg px-3 py-2 text-xs bg-orange-600 hover:bg-orange-500 text-white transition-colors"
//                 >
//                   Networks
//                 </button>
//               </div>
//             </div>

//             {/* Wallet Actions */}
//             <div className="rounded-xl border border-gray-700 bg-gray-800 p-4">
//               <div className="flex items-center justify-between">
//                 <span className="text-gray-400 text-sm">Wallet Actions</span>
//                 <div className="flex items-center gap-2">
//                   <button
//                     onClick={handleExportKey}
//                     className="rounded-lg px-4 py-2 text-sm bg-dex-bg-secondary hover:bg-dex-bg-highlight text-white"
//                   >
//                     Export Private Key
//                   </button>
//                   <button
//                     onClick={handleLogout}
//                     disabled={isSigningOut}
//                     className={`rounded-lg px-3 py-2 text-sm text-gray-100 ${
//                       isSigningOut
//                         ? "bg-gray-600 cursor-not-allowed"
//                         : "bg-gray-700 hover:bg-gray-600"
//                     }`}
//                   >
//                     {isSigningOut ? "Signing out..." : "Logout"}
//                   </button>
//                 </div>
//               </div>
//               {exportStatus && (
//                 <div className="mt-3 text-center text-xs text-gray-300">
//                   {exportStatus}
//                 </div>
//               )}
//             </div>
//           </div>
//         )}

//         {!isAuthenticated && (
//           <div className="text-center text-gray-400 text-sm">
//             Click the button above to connect.
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default WalletPage;



// import React from "react";
// import { usePrivy, useWallets, useLogin } from "@privy-io/react-auth";

// const WalletPage = () => {
//   const { ready, authenticated, logout } = usePrivy();
//   const { wallets } = useWallets();
//   const { login } = useLogin();

//   const address = wallets && wallets[0]?.address;

//   if (!ready) {
//     return (
//       <div className="flex justify-center items-center h-screen text-white">
//         Loading...
//       </div>
//     );
//   }

//   return (
//     <div className="container mx-auto p-8">
//       <div className="max-w-xl mx-auto">
//         <div className="mb-6 text-center">
//           <h1 className="text-2xl font-semibold text-white">Wallet</h1>
//           <p className="text-sm text-gray-400">
//             Authenticate and manage your embedded wallet
//           </p>
//         </div>

//         {/* Auth/Login Button */}
//         <div className="flex justify-center mb-6">
//           {!authenticated ? (
//             <button
//               onClick={login}
//               className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-500"
//             >
//               Login
//             </button>
//           ) : (
//             <button
//               onClick={logout}
//               className="rounded-lg bg-gray-700 hover:bg-gray-600 px-4 py-2 text-white"
//             >
//               Logout
//             </button>
//           )}
//         </div>

//         {/* Wallet Info */}
//         {authenticated && address && (
//           <div className="space-y-4">
//             <div className="rounded-xl border border-gray-700 bg-gray-800 p-4">
//               <div className="flex items-center justify-between">
//                 <span className="text-gray-400 text-sm">Address</span>
//                 <div className="flex items-center gap-2">
//                   <code className="text-xs text-white bg-gray-900/60 px-2 py-1 rounded">
//                     {address.slice(0, 8)}...{address.slice(-4)}
//                   </code>
//                   <button
//                     onClick={() => navigator.clipboard.writeText(address)}
//                     className="text-xs px-2 py-1 rounded bg-gray-700 hover:bg-gray-600 text-gray-100"
//                   >
//                     Copy
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}

//         {!authenticated && (
//           <div className="text-center text-gray-400 text-sm">
//             Click the button above to connect.
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default WalletPage;




// import React from "react";
// import { usePrivy, useWallets, useSolanaWallets } from "@privy-io/react-auth";

// const WalletPage = () => {
//   const { ready, authenticated, login, logout } = usePrivy();

//   // EVM wallets
//   const { wallets: evmWallets } = useWallets();
//   // Solana wallets
//   const { wallets: solWallets } = useSolanaWallets();

//   const evmAddress = evmWallets && evmWallets[0]?.address;
//   const solAddress = solWallets && solWallets[0]?.address;

//   if (!ready) {
//     return (
//       <div className="flex justify-center items-center h-screen text-white">
//         Loading...
//       </div>
//     );
//   }

//   return (
//     <div className="container mx-auto p-8">
//       <div className="max-w-xl mx-auto">
//         <div className="mb-6 text-center">
//           <h1 className="text-2xl font-semibold text-white">Wallet</h1>
//           <p className="text-sm text-gray-400">
//             Authenticate and manage your embedded wallet
//           </p>
//         </div>

//         {/* Auth/Login Button */}
//         <div className="flex justify-center mb-6">
//           {!authenticated ? (
//             <button
//               onClick={login}
//               className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-500"
//             >
//               Connect Wallet
//             </button>
//           ) : (
//             <button
//               onClick={logout}
//               className="rounded-lg bg-gray-700 hover:bg-gray-600 px-4 py-2 text-white"
//             >
//               Logout
//             </button>
//           )}
//         </div>

//         {/* Wallet Info */}
//         {authenticated && (
//           <div className="space-y-4">
//             {evmAddress && (
//               <div className="rounded-xl border border-gray-700 bg-gray-800 p-4">
//                 <div className="flex items-center justify-between">
//                   <span className="text-gray-400 text-sm">EVM Address</span>
//                   <div className="flex items-center gap-2">
//                     <code className="text-xs text-white bg-gray-900/60 px-2 py-1 rounded">
//                       {evmAddress.slice(0, 8)}...{evmAddress.slice(-4)}
//                     </code>
//                     <button
//                       onClick={() => navigator.clipboard.writeText(evmAddress)}
//                       className="text-xs px-2 py-1 rounded bg-gray-700 hover:bg-gray-600 text-gray-100"
//                     >
//                       Copy
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             )}

//             {solAddress && (
//               <div className="rounded-xl border border-gray-700 bg-gray-800 p-4">
//                 <div className="flex items-center justify-between">
//                   <span className="text-gray-400 text-sm">Solana Address</span>
//                   <div className="flex items-center gap-2">
//                     <code className="text-xs text-white bg-gray-900/60 px-2 py-1 rounded">
//                       {solAddress.slice(0, 8)}...{solAddress.slice(-4)}
//                     </code>
//                     <button
//                       onClick={() => navigator.clipboard.writeText(solAddress)}
//                       className="text-xs px-2 py-1 rounded bg-gray-700 hover:bg-gray-600 text-gray-100"
//                     >
//                       Copy
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>
//         )}

//         {!authenticated && (
//           <div className="text-center text-gray-400 text-sm">
//             Click the button above to connect.
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default WalletPage;





// import React from "react";
// import {
//   usePrivy,
//   useWallets,
//   useSolanaWallets,
//   useSignMessage,
//   getEmbeddedConnectedWallet,
// } from "@privy-io/react-auth";

// const WalletCard = ({ address, type }) => (
//   <div className="rounded-xl border border-gray-700 bg-gray-800 p-4">
//     <div className="flex items-center justify-between">
//       <span className="text-gray-400 text-sm">{type} Address</span>
//       <div className="flex items-center gap-2">
//         <code className="text-xs text-white bg-gray-900/60 px-2 py-1 rounded">
//           {address.slice(0, 8)}...{address.slice(-4)}
//         </code>
//         <button
//           onClick={() => navigator.clipboard.writeText(address)}
//           className="text-xs px-2 py-1 rounded bg-gray-700 hover:bg-gray-600 text-gray-100"
//         >
//           Copy
//         </button>
//       </div>
//     </div>
//   </div>
// );

// const WalletPage = () => {
//   const { ready, authenticated, login, logout } = usePrivy();
//   const { wallets: evmWallets } = useWallets();
//   const { wallets: solWallets } = useSolanaWallets();
//   const { signMessage } = useSignMessage();

//   const handleExportEmbeddedWallet = async () => {
//     try {
//       const wallet = await getEmbeddedConnectedWallet();
//       if (!wallet) throw new Error("No embedded wallet available");

//       // Correct: use method to export private key safely
//       const privateKey = await wallet.exportPrivateKey();
//       await navigator.clipboard.writeText(privateKey);
//       alert("Embedded wallet private key copied!");
//     } catch (err) {
//       alert("Failed to export wallet: " + err.message);
//     }
//   };

//   if (!ready) {
//     return (
//       <div className="flex justify-center items-center h-screen text-white">
//         Loading...
//       </div>
//     );
//   }

//   return (
//     <div className="container mx-auto p-8">
//       <div className="max-w-xl mx-auto">
//         <div className="mb-6 text-center">
//           <h1 className="text-2xl font-semibold text-white">Wallet</h1>
//           <p className="text-sm text-gray-400">
//             Authenticate and manage your embedded wallet
//           </p>
//         </div>

//         {/* Auth/Login Button */}
//         <div className="flex justify-center mb-6 gap-2">
//           {!authenticated ? (
//             <button
//               onClick={login}
//               className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-500"
//             >
//               Connect Wallet
//             </button>
//           ) : (
//             <button
//               onClick={logout}
//               className="rounded-lg bg-gray-700 hover:bg-gray-600 px-4 py-2 text-white"
//             >
//               Logout
//             </button>
//           )}

//           {authenticated && (
//             <>
//               <button
//                 onClick={handleExportEmbeddedWallet}
//                 className="rounded-lg bg-purple-600 hover:bg-purple-500 px-4 py-2 text-white"
//               >
//                 Export Embedded Wallet
//               </button>
//               <button
//                 onClick={() =>
//                   signMessage({ message: "Hello from DexStreet!" }) // ✅ fixed
//                 }
//                 className="rounded-lg bg-green-600 hover:bg-green-500 px-4 py-2 text-white"
//               >
//                 Sign a Message
//               </button>
//             </>
//           )}
//         </div>

//         {/* Wallet Info */}
//         {authenticated && (
//           <div className="space-y-4">
//             {evmWallets?.map((w, i) => (
//               <WalletCard key={`evm-${i}`} address={w.address} type="EVM" />
//             ))}
//             {solWallets?.map((w, i) => (
//               <WalletCard key={`sol-${i}`} address={w.address} type="Solana" />
//             ))}
//           </div>
//         )}

//         {!authenticated && (
//           <div className="text-center text-gray-400 text-sm">
//             Click the button above to connect.
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default WalletPage;






import React, { useState } from "react";
import {
  usePrivy,
  useWallets,
  useSolanaWallets,
  useSignMessage,
  getEmbeddedConnectedWallet,
} from "@privy-io/react-auth";
import { ethers } from "ethers";
import {
  Connection,
  PublicKey,
  Transaction,
  SystemProgram,
  sendAndConfirmTransaction,
} from "@solana/web3.js";

const WalletCard = ({ address, type }) => (
  <div className="rounded-xl border border-gray-700 bg-gray-800 p-4">
    <div className="flex items-center justify-between">
      <span className="text-gray-400 text-sm">{type} Address</span>
      <div className="flex items-center gap-2">
        <code className="text-xs text-white bg-gray-900/60 px-2 py-1 rounded">
          {address.slice(0, 8)}...{address.slice(-4)}
        </code>
        <button
          onClick={() => navigator.clipboard.writeText(address)}
          className="text-xs px-2 py-1 rounded bg-gray-700 hover:bg-gray-600 text-gray-100"
        >
          Copy
        </button>
      </div>
    </div>
  </div>
);

const WalletPage = () => {
  const { ready, authenticated, login, logout } = usePrivy();
  const { wallets: evmWallets } = useWallets();
  const { wallets: solWallets } = useSolanaWallets();
  const { signMessage } = useSignMessage();

  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState("");

  const handleExportEmbeddedWallet = async () => {
    try {
      const wallet = await getEmbeddedConnectedWallet();
      if (!wallet) throw new Error("No embedded wallet available");
      const privateKey = await wallet.exportPrivateKey();
      await navigator.clipboard.writeText(privateKey);
      alert("Embedded wallet private key copied!");
    } catch (err) {
      alert("Failed to export wallet: " + err.message);
    }
  };

  const handleSendEvm = async () => {
    try {
      if (!evmWallets?.length) throw new Error("No EVM wallet connected");
      const provider = new ethers.BrowserProvider(
        evmWallets[0].getEthereumProvider()
      );
      const signer = await provider.getSigner();
      const tx = await signer.sendTransaction({
        to: recipient,
        value: ethers.parseEther(amount),
      });
      alert(`EVM Tx sent: ${tx.hash}`);
    } catch (err) {
      alert("EVM payment failed: " + err.message);
    }
  };

  const handleSendSol = async () => {
    try {
      if (!solWallets?.length) throw new Error("No Solana wallet connected");
      const solProvider = solWallets[0].getSolanaProvider();
      const connection = new Connection("https://api.mainnet-beta.solana.com");

      const fromPubKey = new PublicKey(solWallets[0].address);
      const toPubKey = new PublicKey(recipient);

      const tx = new Transaction().add(
        SystemProgram.transfer({
          fromPubkey: fromPubKey,
          toPubkey: toPubKey,
          lamports: parseFloat(amount) * 1e9, // SOL → lamports
        })
      );

      const { signature } = await solProvider.signAndSendTransaction(tx);
      await connection.confirmTransaction(signature);
      alert(`Solana Tx sent: ${signature}`);
    } catch (err) {
      alert("Solana payment failed: " + err.message);
    }
  };

  if (!ready) {
    return (
      <div className="flex justify-center items-center h-screen text-white">
        Loading...
      </div>
    );
  }

  return (
    <div className="container mx-auto p-8">
      <div className="max-w-xl mx-auto">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-semibold text-white">Wallet</h1>
          <p className="text-sm text-gray-400">
            Authenticate, manage your wallet & send payments
          </p>
        </div>

        {/* Auth/Login Button */}
        <div className="flex justify-center mb-6 gap-2">
          {!authenticated ? (
            <button
              onClick={login}
              className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-500"
            >
              Connect Wallet
            </button>
          ) : (
            <button
              onClick={logout}
              className="rounded-lg bg-gray-700 hover:bg-gray-600 px-4 py-2 text-white"
            >
              Logout
            </button>
          )}

          {authenticated && (
            <>
              <button
                onClick={handleExportEmbeddedWallet}
                className="rounded-lg bg-purple-600 hover:bg-purple-500 px-4 py-2 text-white"
              >
                Export Embedded Wallet
              </button>
              <button
                onClick={() =>
                  signMessage({ message: "Hello from DexStreet!" })
                }
                className="rounded-lg bg-green-600 hover:bg-green-500 px-4 py-2 text-white"
              >
                Sign a Message
              </button>
            </>
          )}
        </div>

        {/* Wallet Info */}
        {authenticated && (
          <div className="space-y-4">
            {evmWallets?.map((w, i) => (
              <WalletCard key={`evm-${i}`} address={w.address} type="EVM" />
            ))}
            {solWallets?.map((w, i) => (
              <WalletCard key={`sol-${i}`} address={w.address} type="Solana" />
            ))}
          </div>
        )}

        {/* Payment Form */}
        {authenticated && (
          <div className="mt-6 p-4 rounded-xl border border-gray-700 bg-gray-800">
            <h2 className="text-white text-lg mb-2">Send Payment</h2>
            <input
              type="text"
              placeholder="Recipient Address"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              className="w-full mb-2 p-2 rounded bg-gray-900 text-white"
            />
            <input
              type="number"
              placeholder="Amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full mb-2 p-2 rounded bg-gray-900 text-white"
            />
            <div className="flex gap-2">
              <button
                onClick={handleSendEvm}
                className="rounded-lg bg-blue-600 hover:bg-blue-500 px-4 py-2 text-white"
              >
                Send ETH
              </button>
              <button
                onClick={handleSendSol}
                className="rounded-lg bg-yellow-600 hover:bg-yellow-500 px-4 py-2 text-white"
              >
                Send SOL
              </button>
            </div>
          </div>
        )}

        {!authenticated && (
          <div className="text-center text-gray-400 text-sm">
            Click the button above to connect.
          </div>
        )}
      </div>
    </div>
  );
};

export default WalletPage;
