import {  } from "react-router";
import { Route, Routes, useNavigate } from "react-router";
import PageHeader from "./components/PageHeader";
import SidebarLinksNav from "./components/SideBarLinksNav";
import EconomicIndicators from "./pages/EconomicIndicators";
import CurrencyAndMarkets from "./pages/CurrencyAndMarkets";
import EconomicCalendar from "./pages/EconomicCalendar";
import DataSources from "./pages/DataSources";

function App() {
  const navigate = useNavigate();

  const sidebarLinks = [
    {"label": "Economic Indicators", "id": 1, "path": "/economic_indicators"},
    {"label": "Currency & Markets", "id": 2, "path": "/currency_and_markets"},
    {"label": "Economic Calendar", "id": 3, "path": "/economic_calendar"},
    {"label": "Data Sources", "id": 4, "path": "/data_sources"},
  ]; 

  return (
    <div className="p-2 md:p-6 lg:p-6 min-h-screen">
      <PageHeader />
      <main className="grid grid-cols-5 min-h-screen">
        <SidebarLinksNav sidebarLinks={sidebarLinks} navigate={navigate} />
        <section className="bg-[#FFFFFF] col-span-4">
          <Routes>
            <Route path="/economic_indicators" element={<EconomicIndicators />} />
            <Route path="/currency_and_markets" element={<CurrencyAndMarkets />} />
            <Route path="/economic_calendar" element={<EconomicCalendar />} />
            <Route path="/data_sources" element={<DataSources />} />
          </Routes>
        </section>
      </main>
    </div>
  );
}

export default App;
