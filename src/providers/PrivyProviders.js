// import React from "react";
// import { PrivyProvider } from "@privy-io/react-auth";

// export function PrivyProviders({ children }) {
//   return (
//     <PrivyProvider
//       appId={process.env.REACT_APP_PRIVY_APP_ID} // from Privy dashboard
//       config={{
//         appearance: {
//           theme: "dark", // "light" | "dark"
//           accentColor: "#6366F1", // customize to your brand
//           logo: "https://dexstreet.io/logo.png",
//         },
//         loginMethods: ["email", "google", "wallet"], // choose what you enable in dashboard
//         embeddedWallets: {
//           createOnLogin: "all-users", // auto-create wallets for everyone
//         },
//       }}
//     >
//       {children}
//     </PrivyProvider>
//   );
// }



import React from "react";
import { PrivyProvider } from "@privy-io/react-auth";

export function PrivyProviders({ children }) {
  return (
    <PrivyProvider
      appId={process.env.REACT_APP_PRIVY_APP_ID} // from Privy dashboard
      config={{
        appearance: {
          theme: "dark", // "light" | "dark"
          accentColor: "#6366F1", // customize to your brand
          logo: "https://dexstreet.io/logo.png",
        },
        loginMethods: ["email", "google", "wallet"], // choose what you enable in dashboard
        embeddedWallets: {
          ethereum: {
            createOnLogin: "all-users", // auto-create wallets for everyone
          },
          solana: {
            createOnLogin: "all-users", // auto-create wallets for everyone
          },
        },
      }}
    >
      {children}
    </PrivyProvider>
  );
}
