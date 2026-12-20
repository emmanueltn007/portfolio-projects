import { useState } from "react";
import DesktopNav from "./DesktopNav";
import MobileNav from "./MobileNav";

function Header({ navTabs, navigate }) {

    const [openMenu, setOpenMenu] = useState(false);

    function handleMenuOpen () {
        setOpenMenu(prev => !prev);
    }

    return (
        <header className="flex justify-between items-center relative p-2">
            <img className="h-12" src="./images/logo.png" alt="hireflow's logo" />

            {/* MOBILE NAV */}
            <MobileNav openMenu={openMenu} setOpenMenu={setOpenMenu} navTabs={navTabs} handleMenuOpen={handleMenuOpen} navigate={navigate} />

            {/* DESKTOP NAV */}
            <DesktopNav navTabs={navTabs} navigate={navigate} />
        </header>
    );
}

export default Header