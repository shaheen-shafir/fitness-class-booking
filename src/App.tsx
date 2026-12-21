import {Routes,Route} from"react-router-dom";
import Home from './pages/Home';
import Classes from "./pages/Classes";
import Login from "./pages/Login";

function App(){
  return (
    <>
    <header className="appHeader">
      <p className="siteName">
        FITBOOK
      </p>
      <nav>
        <a href="#">Home</a>
        <a href="#">Classes</a>
        <a href="#">My Bookings</a>
      </nav>
      <a href="#" className="loginButton">Login</a>
    </header>
    <main>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/Classes" element={<Classes/>}/>
        <Route path="/Login" element={<Login/>}/>
      </Routes>
    </main>
    </>
  );
}
export default App;