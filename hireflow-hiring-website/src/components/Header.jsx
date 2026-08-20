import { useState } from "react";
import DesktopNav from "./DesktopNav";
import MobileNav from "./MobileNav";

function Header({ navTabs, navigate }) {

    const [openMenu, setOpenMenu] = useState(false);

    function handleMenuOpen () {
        setOpenMenu(prev => !prev);
    }

    return (
        <header className="flex justify-between items-center relative">
            <img className="h-12" src="./images/logo.png" alt="hireflow's logo" />

            {/* MOBILE NAV */}
            <MobileNav openMenu={openMenu} handleMenuOpen={handleMenuOpen} />

            {/* DESKTOP NAV */}
            <DesktopNav navTabs={navTabs} navigate={navigate} />
        </header>
    );
}

export default Header