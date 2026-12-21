import Home from './pages/Home';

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
      <Home />
    </main>
    </>
  );
}
export default App;