import { Outlet } from "react-router";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

const AppLayout = () => {
  return (
    <div className="w-full min-h-screen flex flex-col gap-4 justify-between">
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
};

export default AppLayout;
