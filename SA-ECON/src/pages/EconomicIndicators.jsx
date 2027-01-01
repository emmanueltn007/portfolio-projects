import { Route, Routes } from "react-router";
import All from "../components/indicators/All";
import Growth from "../components/indicators/Growth";
import Inflation from "../components/indicators/Inflation";
import Labour from "../components/indicators/Labour";
import Monetary from "../components/indicators/Monetary";

function EconomicIndicators({ navigate }) {

    const base = "/economic_indicators";

    const tabs = [
        { "label": "All", "id": 1, "path": base },
        { "label": "Growth", "id": 2, "path": `${base}/growth` },
        { "label": "Inflation", "id": 3, "path": `${base}/inflation` },
        { "label": "Labour", "id": 4, "path": `${base}/labour` },
        { "label": "Monetary", "id": 5, "path": `${base}/monetary` }
    ];

    return (
        <div className="p-2 md:p-6 lg:p-6">
            <div className="flex flex-col gap-2">
                <h3 className="text-[#252A57] text-2xl font-semibold">
                    Economic Indicators
                </h3>
                <p className="text-[#777B91]">
                    A Comprehensive Overview of South Africa
                </p>
                <div className="flex items-center justify-between">
                    {tabs.map((tab) => {
                        return (
                            <div key={tab.id} onClick={() => navigate(tab.path)} className="text-[#252A57] font-semibold cursor-pointer">{tab.label}</div>
                        )
                    })}
                </div>
            </div>
            <div>
                <Routes>
                    <Route index element={<All />} />
                    <Route path="growth" element={<Growth />} />
                    <Route path="inflation" element={<Inflation />} />
                    <Route path="labour" element={<Labour />} />
                    <Route path="monetary" element={<Monetary />} />
                </Routes>
            </div>

        </div>
    );
}

export default EconomicIndicators