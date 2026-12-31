import AppRoutes from "./routes/AppRoutes";
import Header from "./shared/components/Header";
import Navigation from "./shared/components/Navigation";
import Sidebar from "./shared/components/Sidebar";

export default function App() {
  return (
    <>
      <Header>
        <Navigation />
      </Header>
      <Sidebar>
        <navigation/>
      </Sidebar>
       <AppRoutes />
      
      
    </>
  );
}