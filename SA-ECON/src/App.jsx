import PageHeader from "./components/PageHeader";
import SidebarLinks from "./components/SideBarLinks";

function App() {
  return (
    <div className="p-2 md:p-6 lg:p-6 min-h-screen">
      <PageHeader />
      <main className="grid grid-cols-5 min-h-screen">
        <SidebarLinks />
        <section className="bg-[#FFFFFF] col-span-4"></section>
      </main>
    </div>
  );
}

export default App;
