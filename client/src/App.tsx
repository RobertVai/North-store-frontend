import AppRoutes from "./router/AppRoutes";
import ScrollToTop from "./router/ScrollToTop";

const App = () => {
  return (
    <>
      <ScrollToTop />
      <AppRoutes />
    </>
  );
};

export default App;
