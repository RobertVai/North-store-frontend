import { Outlet } from "react-router";
import Header from "../Header/Header";

const MainLayout = () => {
  return (
    <>
      <Header />

      <main>
        <Outlet />
      </main>
    </>
  );
};

export default MainLayout;
