import "./App.css"

function App() {
  return (
    <div className="app">

      {/* =========================
          NAVIGATION
      ========================== */}

      <nav className="navbar">

        <div className="logo">
          VEINX PAY
        </div>

        <div className="nav-links">

          <a href="#how-it-works">
            How It Works
          </a>

          <a href="#technology">
            Technology
          </a>

          <a href="#security">
            Security
          </a>

          <a href="#demo">
            Demo
          </a>

        </div>

        <a
          href="#demo"
          className="nav-button"
        >
          Try Veinx Pay
        </a>

      </nav>


      {/* =========================
          HERO SECTION
      ========================== */}

      <main>

        <section className="hero">

          <div className="hero-content">

            <p className="hero-label">
              THE FUTURE OF PAYMENTS
            </p>

            <h1>
              Aapka Haath Hi
              <br />
              Aapka Wallet.
              <br />
              Hai
            </h1>

            <p className="hero-description">
              Experience a new way to pay using
              AI-powered hand recognition.
            </p>

            <div className="hero-buttons">

              <a
                href="#demo"
                className="primary-button"
              >
                Explore Veinx Pay
              </a>

              <a
                href="#how-it-works"
                className="secondary-button"
              >
                How It Works
              </a>

            </div>

          </div>


          {/* Hand Scanner */}

          <div className="hero-visual">

            <div className="scan-card">

              {/* Background grid */}

              <div className="scan-grid"></div>


              {/* Scanning circles */}

              <div className="scan-ring scan-ring-outer"></div>

              <div className="scan-ring scan-ring-inner"></div>


              {/* Scanning line */}

              <div className="scan-line"></div>


              {/* Hand */}

              <div className="hand-shape">

                <div className="finger finger-1"></div>

                <div className="finger finger-2"></div>

                <div className="finger finger-3"></div>

                <div className="finger finger-4"></div>

                <div className="palm"></div>

                <div className="thumb"></div>

              </div>


              {/* AI points */}

              <div className="ai-point point-1"></div>

              <div className="ai-point point-2"></div>

              <div className="ai-point point-3"></div>

              <div className="ai-point point-4"></div>

              <div className="ai-point point-5"></div>


              {/* AI labels */}

              <div className="ai-label label-top">
                HAND DETECTION
              </div>

              <div className="ai-label label-right">
                AI ANALYSIS
              </div>

              <div className="ai-label label-bottom">
                VERIFIED
              </div>


              {/* Status */}

              <div className="scan-status">

                <span className="status-dot"></span>

                Hand detected

              </div>

            </div>

          </div>

        </section>


        {/* =========================
            HOW IT WORKS
        ========================== */}

        <section
          id="how-it-works"
          className="how-section"
        >

          <div className="section-heading">

            <p className="section-label">
              HOW IT WORKS
            </p>

            <h2>
              Your hand.
              <br />
              Your identity.
              <br />
              Your payment.
            </h2>

            <p className="section-description">
              Hand Pay combines computer vision,
              artificial intelligence and secure
              authentication to create a new
              payment experience.
            </p>

          </div>


          <div className="steps-container">


            {/* STEP 01 */}

            <div className="step-card">

              <div className="step-number">
                01
              </div>

              <div className="step-icon">
                ✋
              </div>

              <h3>
                Detect
              </h3>

              <p>
                The camera detects your hand and
                tracks its position in real time.
              </p>

            </div>


            {/* STEP 02 */}

            <div className="step-card">

              <div className="step-number">
                02
              </div>

              <div className="step-icon">
                ◉
              </div>

              <h3>
                Identify
              </h3>

              <p>
                AI analyzes hand features and
                matches them with the registered
                user.
              </p>

            </div>


            {/* STEP 03 */}

            <div className="step-card">

              <div className="step-number">
                03
              </div>

              <div className="step-icon">
                ✓
              </div>

              <h3>
                Authenticate
              </h3>

              <p>
                Additional verification confirms
                that the transaction is authorized.
              </p>

            </div>


            {/* STEP 04 */}

            <div className="step-card">

              <div className="step-number">
                04
              </div>

              <div className="step-icon">
                ₹
              </div>

              <h3>
                Pay
              </h3>

              <p>
                Once verified, the payment request
                is processed securely.
              </p>

            </div>

          </div>

        </section>


        {/* =========================
            TECHNOLOGY
        ========================== */}

        <section
          id="technology"
          className="technology-section"
        >

          <div className="technology-heading">

            <p className="section-label">
              TECHNOLOGY
            </p>

            <h2>
              Intelligence
              <br />
              behind the hand.
            </h2>

            <p className="section-description">
              Veinx Pay combines multiple technologies
              to transform a hand gesture into a
              secure payment interaction.
            </p>

          </div>


          <div className="technology-grid">


            {/* COMPUTER VISION */}

            <div className="technology-card">

              <div className="technology-number">
                01
              </div>

              <div className="technology-symbol">
                ◌
              </div>

              <h3>
                Computer Vision
              </h3>

              <p>
                Real-time camera processing detects
                and tracks the user's hand.
              </p>

            </div>


            {/* AI */}

            <div className="technology-card">

              <div className="technology-number">
                02
              </div>

              <div className="technology-symbol">
                AI
              </div>

              <h3>
                AI Recognition
              </h3>

              <p>
                Machine learning models analyze
                hand features and gestures.
              </p>

            </div>


            {/* BIOMETRIC */}

            <div className="technology-card">

              <div className="technology-number">
                03
              </div>

              <div className="technology-symbol">
                ◉
              </div>

              <h3>
                Authentication
              </h3>

              <p>
                Identity verification adds another
                layer before a transaction.
              </p>

            </div>


            {/* PAYMENT */}

            <div className="technology-card">

              <div className="technology-number">
                04
              </div>

              <div className="technology-symbol">
                ₹
              </div>

              <h3>
                Payment Processing
              </h3>

              <p>
                The verified payment request is
                sent to the payment infrastructure.
              </p>

            </div>

          </div>

        </section>


        {/* =========================
            SECURITY
        ========================== */}

        <section
          id="security"
          className="security-section"
        >

          <div className="security-content">

            <p className="section-label">
              SECURITY
            </p>

            <h2>
              Security comes
              <br />
              before payment.
            </h2>

            <p className="section-description">
              A payment should not happen simply
              because a hand is detected. Veins Pay
              is designed around multiple stages of
              verification.
            </p>

          </div>


          <div className="security-grid">


            <div className="security-card">

              <span>
                01
              </span>

              <h3>
                Hand Detection
              </h3>

              <p>
                Detect the hand before processing
                the payment interaction.
              </p>

            </div>


            <div className="security-card">

              <span>
                02
              </span>

              <h3>
                User Verification
              </h3>

              <p>
                Verify that the detected user matches
                the registered identity.
              </p>

            </div>


            <div className="security-card">

              <span>
                03
              </span>

              <h3>
                Transaction Confirmation
              </h3>

              <p>
                Confirm the transaction before
                processing the payment.
              </p>

            </div>


            <div className="security-card">

              <span>
                04
              </span>

              <h3>
                Secure Processing
              </h3>

              <p>
                Send only the required information
                to the payment system.
              </p>

            </div>

          </div>

        </section>


        {/* =========================
            DEMO
        ========================== */}

        <section
          id="demo"
          className="demo-section"
        >

          <div className="demo-content">

            <p className="section-label">
              LIVE DEMONSTRATION
            </p>

            <h2>
              Experience
              <br />
              Hand Pay.
            </h2>

            <p>
              See how the system detects,
              identifies and processes a
              payment interaction.
            </p>

            <button className="primary-button">
              Launch Demo
            </button>

          </div>


          <div className="demo-interface">

            <div className="demo-top">

              <span>
                VEINX PAY
              </span>

              <span className="demo-live">
                ● LIVE
              </span>

            </div>


            <div className="demo-camera">

              <div className="camera-ring">

                <div className="camera-hand">
                  ✋
                </div>

              </div>

              <div className="camera-status">
                Hand detected
              </div>

            </div>


            <div className="demo-payment">

              <span>
                Transaction
              </span>

              <strong>
                ₹100
              </strong>

            </div>

          </div>

        </section>


        {/* =========================
            FINAL CTA
        ========================== */}

        <section className="cta-section">

          <p className="section-label">
            VEINX PAY
          </p>

          <h2>
            The next payment
            <br />
            could be your hand.
          </h2>

          <p>
            Aapka Haath Hi Aapka Wallet Hai.
          </p>

          <a
            href="#demo"
            className="primary-button"
          >
            Explore Veinx Pay
          </a>

        </section>

      </main>


      {/* =========================
          FOOTER
      ========================== */}

      <footer className="footer">

  <div className="footer-brand">
    <h3>VEINX PAY</h3>
    <p>Aapka Haath Hi Aapka Wallet</p>
  </div>

  <div className="footer-links">
    <a href="#how-it-works">How It Works</a>
    <a href="#technology">Technology</a>
    <a href="#security">Security</a>
    <a href="#demo">Demo</a>
  </div>

  <p className="copyright">
    © 2026 VEINX PAY. Prototype project.
  </p>

  <div className="footer-india">
    Proudly Designed &amp; Manufactured in India
  </div>

</footer>

    </div>
  )
}

export default App