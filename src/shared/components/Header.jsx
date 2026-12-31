import { Link } from 'react-router-dom';
import Navigation from './Navigation';
export default function Header(){return <header className="portal-header"><div className="header-inner"><Link to="/" className="brand"><span className="brand-mark" aria-hidden="true">OJN</span><span><strong>Odisha Jan Nirikshan</strong><small>Public Infrastructure Monitoring System</small></span></Link><Navigation/></div></header>}
