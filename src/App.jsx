import './App.css'

function App() {
  return (
    <main className="page">
      <nav className="nav">
        <h2>Munchie<span>Puff</span>VR</h2>
        <div>
          <a>Home</a>
          <a>Videos</a>
          <a>Schedule</a>
          <a>About</a>
        </div>
      </nav>

      <section className="hero">
        <div className="heroText">
          <h1>Munchie<span>Puff</span>VR</h1>
          <h3>VR Gaming. Epic Moments. Real Community.</h3>
          <p>
            Gorilla Tag, funny moments, challenges, and scheduled game nights
            where fans can pick the game and play with me.
          </p>

          <div className="buttons">
            <button>Watch Videos</button>
            <button className="outline">Join the Puff Squad</button>
          </div>
        </div>

        <div className="heroCard">
          <h2>Gorilla Tag</h2>
          <p>Funny VR moments, epic chases, and community game nights.</p>
        </div>
      </section>

      <section className="cards">
        <div className="card">
          <h2>Scheduled Game Nights</h2>
          <p>Meet up with me in Gorilla Tag or other VR games.</p>
          <button>See Schedule</button>
        </div>

        <div className="card">
          <h2>You Pick the Game</h2>
          <p>Fans can help choose what game we play next.</p>
          <button>Vote Soon</button>
        </div>

        <div className="card">
          <h2>Latest Videos</h2>
          <p>Watch funny moments, challenges, and VR adventures.</p>
          <button>View Videos</button>
        </div>
      </section>
    </main>
  )
}

export default App