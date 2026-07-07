import './App.css'
import Navbar from './components/Navbar'

function App() {
  return (
    <main className="page">
      <Navbar />

      <section className="hero heroEpic">
        <div className="heroText">
          <p className="eyebrow">Gorilla Tag and More!</p>

          <h1>
            Welcome to the <span>Puff Squad!</span>
          </h1>

          <h3>
            Epic Gorilla Tag Adventures, VR Games, and Community Game Nights!
          </h3>

          <div className="buttons">
            <button>▶ Watch Latest Video</button>
            <button className="outline">Join the Community</button>
          </div>
        </div>

        <div className="heroCard heroPoster">
          <div className="heroOverlay">
            <h2>🦍 MunchiePuffVR</h2>
            <p>Funny moments, crazy chases, and good vibes only.</p>
          </div>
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