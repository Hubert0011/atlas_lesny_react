export default function HomeSection({ setActiveTab }) {
  return (
    <>
      <section className="hero-section">
        <div className="container hero-content">
          <h1>Odkryj tajemnice polskich lasów</h1>
          <p>
            Poznaj bogactwo flory i fauny, które kryje się w naszych puszczach i borach. Interaktywny przewodnik po dzikiej przyrodzie.
          </p>
          <button className="btn btn-primary" onClick={() => setActiveTab('flora')}>
            Przejdź do atlasu flory
          </button>
        </div>
      </section>

      <section className="about-section">
        <div className="container">
          <h2>Lasy w Polsce</h2>
          <p>
            Lasy zajmują niemal 30% powierzchni naszego kraju. Stanowią dom dla tysięcy gatunków roślin, zwierząt i grzybów. W atlasie został zebrane te najczęściej spotykane. Często je widzimy, ale nie wiemy na co patrzymy. Tutaj wszystkiego się dowiesz.
          </p>
          <p>Wybierz interesujący Cię dział z menu powyżej, aby rozpocząć eksplorację!</p>
        </div>
      </section>
    </>
  );
}