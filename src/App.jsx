import AppRoutes from "./routes/AppRoutes";
import Footer from "./shared/components/Footer";
import Header from "./shared/components/Header";
import Navigation from "./shared/components/Navigation";
import Sidebar from "./shared/components/Sidebar";

export default function App() {
  return (
   
    <div className="app">
      <Header>
        <Navigation />
      </Header>

      <Sidebar/>

      <main className="app__content">
        <AppRoutes/>
      </main>

      <Footer/>
    </div>
  );
}
