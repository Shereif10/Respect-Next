export default function OurClients() {
  const clients = ["amas", "adri", "mosaad", "alhazem", "hager"];

  return (
      <section className="our-clients">
        <h2 className="clients-title">Our Clients</h2>

        <div className="clients-row">
          {clients.map((name) => (
            <div key={name} className="client-item">
              {/* اللوجو الطبيعي */}
              <img
                src={`/assets/${name}.png`}
                alt={name}
                className="client-logo"
              />

              {/* العدسة */}
              <div className="lens">
                <div className="lens-inner">
                  <img
                    src={`/assets/${name}.png`}
                    alt={name}
                    className="lens-logo"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
  );
}
