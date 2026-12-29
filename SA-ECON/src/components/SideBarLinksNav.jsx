import { useState } from "react"

function SidebarLinksNav ({ sidebarLinks, navigate }) {

    const [ active, setActive ] = useState(sidebarLinks[0]); 

    return (
        <section className="flex flex-col gap-4 font-semibold text-[#24263B] bg-[#F7F8FC] col-span-1 p-4 md:p-6 lg:p-6">
          {sidebarLinks.map((link) => {

            function handleClick () {
                 navigate(link.path);
                 setActive(link.id);
                 console.log("Hello World!!!")
            }

            return (
                <div className={`hover:text-white hover:bg-[rgba(36,38,59,0.75)] transition-all duration-300 ease-in-out cursor-pointer p-2 rounded-sm ${active === link.id ? "text-white bg-[#24263B]" : ""}`}key={link.id} onClick={handleClick}>
                    {link.label}
                </div>
            )
          })}
        </section>
    );
}

export default SidebarLinksNav