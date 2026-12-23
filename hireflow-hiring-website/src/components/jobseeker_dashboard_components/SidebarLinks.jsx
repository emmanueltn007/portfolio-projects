function SidebarLinks({ jobseekerSidebarLinks, navigate, setOpenMenu }) {
    return (
        <ul className="flex flex-col gap-2">
            {jobseekerSidebarLinks.map((link) => {
                function handleClick(e) {
                        e.preventDefault();
                        setOpenMenu?.(false);
                        navigate(link.path);
                    }
                return (
                    <li onClick={handleClick} key={link.id} className="lg:flex lg:items-center lg:gap-2 font-semibold lg:font-bold lg:text-green-950 lg:bg-white 1 lg:p-2 cursor-pointer lg:rounded-sm max-lg:border-b max-lg:border-b-green-800 max-lg:pb-2">
                        <img className="w-6 max-lg:hidden" src={link.icons} alt={`${link.label} icon`} />
                        {link.label}
                    </li>
                )
            })}
        </ul>
    );
}

export default SidebarLinks