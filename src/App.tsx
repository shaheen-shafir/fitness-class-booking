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
      <section className="mainSection">
        <h1>
          <span className="highlight1">Fitness</span> Class <span className="highlight">Booking</span>
        </h1>
        <p className="introText">
          Find yoga, HIIT, spin and strength classes that fit your schedule,
          and book your place in seconds.
        </p>
        <p className="classTypes">
          Yoga • HIIT • Spin • Strength • Boxing • Dance
        </p>
      </section>
    </main>
    </>
  );
}
export default App;