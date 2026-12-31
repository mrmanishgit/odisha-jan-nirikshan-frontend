import AppRoutes from './routes/AppRoutes';
import Header from './shared/components/Header';
import Footer from './shared/components/Footer';
export default function App() {
  return <><a className="skip-link" href="#content">Skip to content</a><Header/><div id="content"><AppRoutes/></div><Footer/></>;
}
