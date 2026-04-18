import Navbar from "./Navbar";
import Footer from "./Footer";

function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#f0f2f7]">

      <Navbar />

      {/* MAIN CONTENT */}
      <main className="flex-1 w-full px-4 md:px-10 lg:px-16 py-8 md:py-10">
        {children}
      </main>

      <Footer />

    </div>
  );
}

export default Layout;