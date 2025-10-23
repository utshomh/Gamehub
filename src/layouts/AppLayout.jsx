import { Outlet } from "react-router";
import Header from "../components/layout/header/Header";
import Footer from "../components/layout/Footer";
import Wrapper from "../components/layout/Wrapper";

const AppLayout = () => {
  return (
    <div className="w-full min-h-screen flex flex-col gap-4 justify-between bg-base-200 text-base-content">
      <Header />
      <Wrapper as="main">
        <Outlet />
      </Wrapper>
      <Footer />
    </div>
  );
};

export default AppLayout;
