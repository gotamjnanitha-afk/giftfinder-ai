
import { useState } from "react";
import {
  Gift, Sparkles, Heart, WandSparkles, LoaderCircle,
  Lightbulb, ArrowRight, RefreshCw
} from "lucide-react";
import "./App.css";

const initialForm = {
  occasion: "Birthday",
  relationship: "Friend",
  age: "21",
  budget: "1000",
  interests: "",
  preferences: ""
};

// Select a relevant product image for each gift
function getGiftImage(gift) {
  const text = `${gift.name || ""} ${gift.description || ""}`.toLowerCase();

  // Cakes
  if (/cake|cupcake|pastry/.test(text)) {
    return "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700";
  }

  // Watches
  if (/smart.?watch|watch/.test(text)) {
    return "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700";
  }

  // Hampers
  if (/hamper|gift basket|chocolate box/.test(text)) {
    return "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=700";
  }

  // Perfume
  if (/perfume|fragrance|cologne/.test(text)) {
    return "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=700";
  }

  // Photo frames
  if (/photo frame|picture frame|memory frame/.test(text)) {
    return "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=700";
  }

  // Flowers
  if (/flower|bouquet|roses/.test(text)) {
    return "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=700";
  }

  // Books
  if (/book|novel|journal|diary/.test(text)) {
    return "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=700";
  }

  // Headphones and music
  if (/headphone|earphone|speaker|music/.test(text)) {
    return "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700";
  }

  // Jewellery
  if (/jewel|necklace|bracelet|ring|earring/.test(text)) {
    return "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=700";
  }

  // Art and hobby kits
  if (/art kit|hobby|painting|drawing|craft|stationery/.test(text)) {
    return "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=700";
  }

  // Experience gifts
  if (/voucher|experience|workshop|trip|travel/.test(text)) {
    return "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=700";
  }

  // Shoes and fashion
  if (/shoe|sneaker|fashion|clothing|dress/.test(text)) {
    return "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700";
  }

  // Plants
  if (/plant|garden|succulent/.test(text)) {
    return "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=700";
  }

  // Personalized gifts and keepsakes
  if (/personalized|custom|keepsake|memory/.test(text)) {
    return "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=700";
  }

  // Electronics
  if (/phone|tablet|laptop|keyboard|mouse|electronic/.test(text)) {
    return "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=700";
  }

  // Default gift image
  return "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=700";
}

function App() {
  const [form, setForm] = useState(initialForm);
  const [results, setResults] = useState([]);
  const [explanation, setExplanation] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [backendStatus, setBackendStatus] = useState("Not checked");

  const update = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  async function checkBackend() {
    try {
      const response = await fetch("/api/health");

      if (!response.ok) {
        throw new Error("Backend returned an error");
      }

      const data = await response.json();

      setBackendStatus(data.success ? "Connected" : "Unavailable");
    } catch {
      setBackendStatus("Backend offline");
    }
  }

  async function getRecommendations(event) {
    event.preventDefault();

    setLoading(true);
    setError("");
    setResults([]);
    setExplanation("");

    try {
      const response = await fetch("/api/recommend", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ...form,
          age: Number(form.age),
          budget: Number(form.budget)
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Could not generate recommendations.");
      }

      setResults(data.recommendations || []);
      setExplanation(data.explanation || "");

    } catch (err) {
      setError(`${err.message} Make sure the Flask backend is running.`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app-shell">

      {/* Navigation */}
      <nav className="navbar">
        <a className="brand" href="#home" aria-label="GiftFinder AI home">
          <span className="brand-icon">
            <Gift size={23} />
          </span>
          <span>GiftFinder <b>AI</b></span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#finder">Find a gift</a>
          <a href="#how-it-works">How it works</a>
        </div>

        <button className="outline-button" onClick={checkBackend}>
          Check server
        </button>
      </nav>

      <main>

        {/* Hero Section */}
        <section className="hero" id="home">
          <div className="hero-copy">

            <div className="eyebrow">
              <Sparkles size={15} />
              THOUGHTFUL GIFTING, MADE SIMPLE
            </div>

            <h1>
              Find a gift that<br />
              <span>means something.</span>
            </h1>

            <p className="hero-description">
              Tell us who you're celebrating, what they love, and your budget.
              GiftFinder AI will help you discover thoughtful ideas for every occasion.
            </p>

            <a className="primary-button" href="#finder">
              Find the perfect gift <ArrowRight size={18} />
            </a>

            <p className="server-status">
              Backend status: <strong>{backendStatus}</strong>
            </p>
          </div>

          <div className="hero-art" aria-hidden="true">
            <div className="art-orbit orbit-one"></div>
            <div className="art-orbit orbit-two"></div>

            <div className="gift-illustration">
              <Gift size={112} strokeWidth={1.35} />
            </div>

            <span className="floating-spark spark-a">
              <Sparkles size={28} />
            </span>

            <span className="floating-spark spark-b">
              <Heart size={25} />
            </span>

            <span className="floating-note">
              A little joy<br />goes a long way
            </span>
          </div>
        </section>

        {/* Gift Finder Form */}
        <section className="finder-section" id="finder">

          <div className="section-heading">
            <div className="eyebrow">
              <WandSparkles size={15} />
              YOUR PERSONAL GIFT ASSISTANT
            </div>

            <h2>Who are we celebrating?</h2>

            <p>
              Share a few details to get gift ideas tailored to your recipient.
            </p>
          </div>

          <div className="finder-layout">

            <form className="finder-form" onSubmit={getRecommendations}>

              <div className="form-grid">

                <label>
                  Occasion

                  <select
                    name="occasion"
                    value={form.occasion}
                    onChange={update}
                  >
                    {[
                      "Birthday",
                      "Anniversary",
                      "Wedding",
                      "Graduation",
                      "Festival",
                      "Housewarming",
                      "Thank You",
                      "Other"
                    ].map(x => (
                      <option key={x}>{x}</option>
                    ))}
                  </select>
                </label>

                <label>
                  Relationship

                  <select
                    name="relationship"
                    value={form.relationship}
                    onChange={update}
                  >
                    {[
                      "Friend",
                      "Mother",
                      "Father",
                      "Sibling",
                      "Partner",
                      "Colleague",
                      "Child",
                      "Other"
                    ].map(x => (
                      <option key={x}>{x}</option>
                    ))}
                  </select>
                </label>

                <label>
                  Recipient's age

                  <input
                    name="age"
                    type="number"
                    min="1"
                    max="120"
                    value={form.age}
                    onChange={update}
                    required
                  />
                </label>

                <label>
                  Your budget (INR ₹)

                  <input
                    name="budget"
                    type="number"
                    min="1"
                    max="1000000"
                    value={form.budget}
                    onChange={update}
                    required
                  />
                </label>

                <label className="full-width">
                  Interests and hobbies

                  <input
                    name="interests"
                    value={form.interests}
                    onChange={update}
                    placeholder="e.g. reading, music, technology, travelling"
                    required
                  />
                </label>

                <label className="full-width">
                  Any extra preferences?
                  <span className="optional"> (optional)</span>

                  <textarea
                    name="preferences"
                    rows="3"
                    value={form.preferences}
                    onChange={update}
                    placeholder="e.g. practical gifts, handmade items, favorite colors..."
                  />
                </label>

              </div>

              <button
                className="primary-button submit-button"
                type="submit"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <LoaderCircle className="spin" size={18} />
                    Finding ideas...
                  </>
                ) : (
                  <>
                    <Sparkles size={18} />
                    Generate gift ideas
                  </>
                )}
              </button>

              <p className="privacy-note">
                Your preferences are used to generate recommendations and save
                your gift-search history locally.
              </p>

            </form>

            {/* Tips */}
            <aside className="tips-card">

              <div className="tips-icon">
                <Lightbulb size={25} />
              </div>

              <h3>A thoughtful tip</h3>

              <p>
                The best gifts reflect what someone enjoys. Add specific hobbies
                or interests to help the AI make more personal suggestions.
              </p>

              <div className="tip-divider"></div>

              <div className="tip-stat">
                <Heart size={17} />
                Made for meaningful moments
              </div>

              <div className="tip-stat">
                <Sparkles size={17} />
                Personalized ideas, not guesswork
              </div>

            </aside>

          </div>
        </section>

        {/* Recommendations */}
        {(error || results.length > 0) && (
          <section className="results-section" aria-live="polite">

            <div className="section-heading">

              <div className="eyebrow">
                <Sparkles size={15} />
                YOUR GIFT IDEAS
              </div>

              <h2>Some lovely possibilities</h2>

              {explanation && <p>{explanation}</p>}

            </div>

            {error && (
              <div className="error-message">
                {error}
              </div>
            )}

            <div className="results-grid">

              {results.map((gift, index) => (

                <article
                  className="result-card"
                  key={`${gift.name}-${index}`}
                >

                  {/* Individual Product Image */}
                  <div className="gift-image-container">

                    <img
                      src={getGiftImage(gift)}
                      alt={gift.name}
                      className="gift-image"
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src =
                          "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=700";
                      }}
                    />

                    <span className="result-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                  </div>

                  {/* Gift Information */}
                  <div className="gift-card-content">

                    <h3>{gift.name}</h3>

                    <p>{gift.description}</p>

                    {gift.estimated_price && (
                      <span className="price">
                        Estimated: {gift.estimated_price}
                      </span>
                    )}

                    <div className="why">
                      <Heart size={15} />
                      {gift.why_it_fits}
                    </div>

                  </div>

                </article>

              ))}

            </div>

            {/* Try Again */}
            {results.length > 0 && (
              <button
                className="text-button"
                onClick={() => {
                  setResults([]);
                  setExplanation("");

                  document.querySelector("#finder")?.scrollIntoView({
                    behavior: "smooth"
                  });
                }}
              >
                <RefreshCw size={16} />
                Try another search
              </button>
            )}

          </section>
        )}

        {/* How It Works */}
        <section className="how-section" id="how-it-works">

          <div className="section-heading">

            <div className="eyebrow">
              SIMPLE BY DESIGN
            </div>

            <h2>Three steps to a great gift</h2>

          </div>

          <div className="steps-grid">

            <div className="step-card">
              <span>01</span>
              <h3>Tell us about them</h3>
              <p>
                Choose the occasion, relationship, budget, and interests.
              </p>
            </div>

            <div className="step-card">
              <span>02</span>
              <h3>Let AI brainstorm</h3>
              <p>
                Our recommendation engine creates ideas around your details.
              </p>
            </div>

            <div className="step-card">
              <span>03</span>
              <h3>Make their day</h3>
              <p>
                Explore the suggestions and choose something meaningful.
              </p>
            </div>

          </div>
        </section>

      </main>

      {/* Footer */}
      <footer>

        <a className="brand footer-brand" href="#home">
          <Gift size={20} />
          GiftFinder <b>AI</b>
        </a>

        <p>Thoughtful ideas for every occasion.</p>

        <small>
          © 2026 GiftFinder AI · Capstone Project
        </small>

      </footer>

    </div>
  );
}

export default App;
