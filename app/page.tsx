
"use client";

import { useEffect, useRef, useState } from "react";

const NAME = "Kalla";

export default function Home() {
  const history = useRef<string[]>([]);
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);

  function goBack() {
    if (history.current.length === 0) return;

    const previousScreen = history.current.pop();

    if (previousScreen) {
      setScreen(previousScreen);
      setLetterOpen(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function handleTouchStart(e: React.TouchEvent<HTMLElement>) {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  }

  function handleTouchEnd(e: React.TouchEvent<HTMLElement>) {
    const endX = e.changedTouches[0].clientX;
    const endY = e.changedTouches[0].clientY;

    const deltaX = endX - touchStartX.current;
    const deltaY = endY - touchStartY.current;

    // Harus berupa geseran horizontal, bukan scroll vertikal
    if (
      deltaX > 85 &&
      Math.abs(deltaX) > Math.abs(deltaY) * 1.3
    ) {
      goBack();
    }
  }

  const [screen, setScreen] = useState("loading");
  const [blown, setBlown] = useState(false);
  const [letterOpen, setLetterOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setScreen("candle"), 2500);
    return () => clearTimeout(timer);
  }, []);

  function go(page: string) {
    if (page === screen) return;

    history.current.push(screen);

    setScreen(page);
    setLetterOpen(false);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  function blowCandle() {
    if (blown) return;
    setBlown(true);
    setTimeout(() => go("home"), 2800);
  }

  return (
    <main
      className="app"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="floating flower flower-one">✿</div>
      <div className="floating flower flower-two">♡</div>
      <div className="floating flower flower-three">✧</div>
      <div className="floating flower flower-four">🌷</div>

      {screen === "loading" && (
        <section className="screen loading-screen">
          <div className="loading-bow">🎀</div>
          <p className="eyebrow">A LITTLE SURPRISE FOR YOU</p>
          <h1 className="loading-title">
            Something lovely<br />is coming...
          </h1>
          <div className="loader">
            <div className="loader-progress" />
          </div>
          <p className="loading-text">PREPARING YOUR SPECIAL DAY ♡</p>
        </section>
      )}

      {screen === "candle" && (
        <section className="screen candle-screen">
          <div className="candle-sparkle">✧ ♡ ✧</div>

          {!blown ? (
            <>
              <p className="eyebrow">TODAY IS ALL ABOUT YOU</p>
              <h1 className="candle-title">
                Happy Birthday,<br />
                <span>{NAME}!</span>
              </h1>

              <p className="description">
                Before we start, close your eyes
                and make a little wish...
              </p>

              <div className="birthday-cake">
                <div className="candle">
                  <div className="flame">🔥</div>
                  <div className="candle-stick" />
                </div>
                <div className="cake-top">
                  <span>♡</span>
                  <span>♡</span>
                  <span>♡</span>
                </div>
                <div className="cake-layer cake-layer-one" />
                <div className="cake-layer cake-layer-two" />
                <div className="cake-plate" />
              </div>

              <p className="wish-hint">
                Make a wish, then blow your candle!
              </p>

              <button className="primary-button blow-button"
                onClick={blowCandle}>
                Blow the Candle ♡
              </button>
            </>
          ) : (
            <div className="wish-success">
              <div className="confetti">🎉 ✨ 🎊</div>
              <div className="extinguished-cake">🎂</div>
              <h1 className="candle-title">
                Your wish<br />
                <span>is on its way!</span>
              </h1>
              <p className="description">
                May every beautiful little wish
                in your heart come true, Kalla. ♡
              </p>
              <div className="success-hearts">♡ ♥ ♡ ♥ ♡</div>
            </div>
          )}
        </section>
      )}

      {screen === "home" && (
        <section className="screen home-screen">
          <div className="top-pill">♡ A SPECIAL DAY FOR YOU ♡</div>

          <div className="home-art">
            <span>🎀</span>
            <span>🎂</span>
            <span>🎀</span>
          </div>

          <p className="eyebrow">A LITTLE WEBSITE MADE WITH LOVE</p>

          <h1 className="main-title">
            It's Your<br />
            <span>Birthday, Kalla!</span>
          </h1>

          <p className="description">
            Today is all about you, your happiness,
            and all the beautiful things you deserve.
          </p>

          <button className="primary-button"
            onClick={() => go("menu")}>
            Open Your Surprise ♡
          </button>

          <p className="bottom-note">made specially for Kalla</p>
        </section>
      )}

      {screen === "menu" && (
        <section className="screen menu-screen">
          <p className="eyebrow">WELCOME TO YOUR SPECIAL DAY</p>

          <h1 className="section-title">
            Hello, <span>{NAME}!</span>
          </h1>

          <p className="description">
            I have prepared a few little surprises.
            Choose one and open it! ♡
          </p>

          <div className="gift-list">
            <button className="gift-card letter-card"
              onClick={() => go("letter")}>
              <div className="gift-emoji">💌</div>
              <div>
                <h3>Birthday Letter</h3>
                <p>A little message from my heart</p>
              </div>
              <span className="card-arrow">↗</span>
            </button>

            <button className="gift-card wishes-card"
              onClick={() => go("wishes")}>
              <div className="gift-emoji">🌷</div>
              <div>
                <h3>My Wishes</h3>
                <p>Beautiful things I wish for you</p>
              </div>
              <span className="card-arrow">↗</span>
            </button>
          </div>
        </section>
      )}

      {screen === "letter" && (
        <section className="screen letter-screen">
          <p className="eyebrow">A LITTLE MESSAGE FOR YOU</p>
          <h1 className="section-title">Birthday Letter</h1>

          <p className="description">
            There's something I want you to read...
          </p>

          {!letterOpen ? (
            <button className="envelope"
              onClick={() => setLetterOpen(true)}
              aria-label="Open birthday letter">
              <span className="envelope-heart">♡</span>
              <span className="envelope-flap" />
              <span className="envelope-hint">tap to open ♡</span>
            </button>
          ) : (
            <article className="letter-paper">
              <div className="letter-decoration">♡ ✿ ♡</div>
              <h2>Dear Kalla,</h2>
              <p>Happy Birthday, sweetheart! ♡</p>
              <p>
                Today is such a beautiful day because it's
                the day someone as special as you came into this world.
              </p>
              <p>
                I hope life treats you gently. I hope you find
                happiness in the smallest things, courage in
                difficult moments, and love wherever you go.
              </p>
              <p>
                Never stop dreaming, never stop growing, and
                never forget how precious you are.
              </p>
              <p>
                You deserve beautiful days, warm hugs, genuine
                smiles, and everything your heart has been wishing for.
              </p>
              <p>
                Once again, happy birthday!
                I'm so glad you exist. ♡
              </p>
              <div className="letter-sign">
                With love,<br />
                Your special someone ♡
              </div>
            </article>
          )}

        </section>
      )}

      {screen === "wishes" && (
        <section className="screen wishes-screen">
          <p className="eyebrow">A NEW CHAPTER BEGINS</p>
          <h1 className="section-title">My Wishes ♡</h1>

          <p className="description">
            A few little wishes for your new age.
          </p>

          <div className="wishes-paper">
            <h2>Dear Kalla...</h2>
            {[
              ["🌸", "May your days be filled with endless happiness."],
              ["✨", "May all your dreams slowly become reality."],
              ["💗", "May you always be surrounded by genuine love."],
              ["🦋", "May you grow into the person you dream of becoming."],
              ["🌷", "May you always find reasons to smile."],
              ["🎀", "And may you never forget to love yourself."],
            ].map(([emoji, wish], index) => (
              <div className="wish-item" key={index}>
                <span>{emoji}</span>
                <p>{wish}</p>
              </div>
            ))}
          </div>

          <div className="final-message">
            You deserve all the lovely things in this universe ♡
          </div>
        </section>
      )}
    </main>
  );
}
