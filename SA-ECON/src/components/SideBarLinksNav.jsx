function SidebarLinksNav ({ sidebarLinks, navigate }) {
    return (
        <section className="flex flex-col gap-2 text-[#24263B] bg-[#F7F8FC] col-span-1 p-2 md:p-6 lg:p-6">
          {sidebarLinks.map((link) => {
            return (
                <div className="cursor-pointer" key={link.id} onClick={() => navigate(link.path)}>
                    {link.label}
                </div>
            )
          })}
        </section>
    );
}

export default SidebarLinksNav