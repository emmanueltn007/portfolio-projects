import { useState } from "react";
import DesktopNav from "./DesktopNav";
import MobileNav from "./MobileNav";

function Header({ jobseekerSidebarLinks, navTabs, navigate }) {

    const [openMenu, setOpenMenu] = useState(false);

    function handleMenuOpen () {
        setOpenMenu(prev => !prev);
    }

    return (
        <header className="bg-white flex justify-between items-center p-2 z-40 sticky top-0">
            <img className="h-10 max-md:hidden" src="./images/hireflow-logo.png" alt="hireflow's logo" />
            <img className="h-12 md:hidden" src="./images/hireflow-logo-only.png" alt="hireflow's logo" />

            {/* MOBILE NAV */}
            <MobileNav jobseekerSidebarLinks={jobseekerSidebarLinks} openMenu={openMenu} setOpenMenu={setOpenMenu} navTabs={navTabs} handleMenuOpen={handleMenuOpen} navigate={navigate} />

            {/* DESKTOP NAV */}
            <DesktopNav navTabs={navTabs} navigate={navigate} />
        </header>
    );
}

export default Header