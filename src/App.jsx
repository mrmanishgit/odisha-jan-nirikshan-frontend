import AppRoutes from "./routes/AppRoutes";
import Header from "./shared/components/Header";
import Navigation from "./shared/components/Navigation";

export default function App() {
  return (
    <>
      <Header>
        <Navigation />
      </Header>

      <AppRoutes />
    </>
  );
}