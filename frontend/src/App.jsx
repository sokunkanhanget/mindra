
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />

      <main className="page" id="home">
        <section className="hero">
          <div className="eyebrow">YOUR NEW WORKSPACE</div>

          <h1>Welcome to Mindra</h1>

          <p className="intro">
            A space to share your thoughts, stories, and ideas anonymously.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
