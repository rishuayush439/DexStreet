// import React, { useState } from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import { OpenfortProviders } from "./providers/OpenfortProviders.js";
// import MainLayout from "./components/layout/MainLayout";
// import TrendingPage from "./pages/TrendingPage";
// import TokenPage from "./pages/TokenPage";
// import SearchModal from "./components/modals/SearchModal";
// import PortfolioPage from "./pages/PortfolioPage";
// import PumpFunPage from "./pages/PumpFunPage";
// import WalletPage from "./pages/WalletPage";

// const App = () => {
//   const [isSearchModalOpen, setSearchModalOpen] = useState(false);

//   return (
//     <OpenfortProviders>
//       <Router>
//         <div className="bg-gray-900 text-white min-h-screen">
//           <MainLayout openSearchModal={() => setSearchModalOpen(true)}>
//             <Routes>
//               <Route path="/" element={<TrendingPage />} />
//               <Route path="/:chainId" element={<TrendingPage />} />
//               <Route path="/:chainId/:tokenAddress" element={<TokenPage />} />
//               <Route path="/portfolio" element={<PortfolioPage />} />
//               <Route path="/pumpfun" element={<PumpFunPage />} />
//               <Route path="/wallet" element={<WalletPage />} />
//             </Routes>
//           </MainLayout>

//           <SearchModal
//             isOpen={isSearchModalOpen}
//             onClose={() => setSearchModalOpen(false)}
//           />
//         </div>
//       </Router>
//     </OpenfortProviders>
//   );
// };

// export default App;




import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { PrivyProviders } from "./providers/PrivyProviders.js"; 
import MainLayout from "./components/layout/MainLayout";
import TrendingPage from "./pages/TrendingPage";
import TokenPage from "./pages/TokenPage";
import SearchModal from "./components/modals/SearchModal";
import PortfolioPage from "./pages/PortfolioPage";
import PumpFunPage from "./pages/PumpFunPage";
import WalletPage from "./pages/WalletPage";

const App = () => {
  const [isSearchModalOpen, setSearchModalOpen] = useState(false);

  return (
    <PrivyProviders> 
      <Router>
        <div className="bg-gray-900 text-white min-h-screen">
          <MainLayout openSearchModal={() => setSearchModalOpen(true)}>
            <Routes>
              <Route path="/" element={<TrendingPage />} />
              <Route path="/:chainId" element={<TrendingPage />} />
              <Route path="/:chainId/:tokenAddress" element={<TokenPage />} />
              <Route path="/portfolio" element={<PortfolioPage />} />
              <Route path="/pumpfun" element={<PumpFunPage />} />
              <Route path="/wallet" element={<WalletPage />} />
            </Routes>
          </MainLayout>

          <SearchModal
            isOpen={isSearchModalOpen}
            onClose={() => setSearchModalOpen(false)}
          />
        </div>
      </Router>
    </PrivyProviders>
  );
};

export default App;
