import {Routes,Route,Link} from"react-router-dom";
import Home from './pages/Home';
import Classes from "./pages/Classes";
import Booking from "./pages/Booking";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";

function App(){
  return (
    <>
    <header className="appHeader">
      <p className="siteName">
        FITBOOK
      </p>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/Classes">Classes</Link>
        <Link to="/Booking">Booking</Link>
      </nav>
      <Link to="/Login" className="loginButton">Login</Link>
    </header>
    <main>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/Classes" element={<Classes/>}/>
        <Route path="/Booking" element={<Booking/>}/>
        <Route path="/Login" element={<Login/>}/>
        <Route path="*" element={<NotFound/>}/>
      </Routes>
    </main>
    </>
  );
}
export default App;