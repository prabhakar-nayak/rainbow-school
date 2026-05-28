import "./index.css";

const Statistics = () => {
  const statsData = [
    {
      number: "1 : 20",
      title: "Teacher : Student",
    },
    {
      number: "1400 +",
      title: "Happy Students",
    },
    {
      number: "10+",
      title: "Acres of Green Campus",
    },
    {
      number: "40+",
      title: "Sports & Clubs",
    },
    {
      number: "100+",
      title: "Cultural Events Yearly",
    },
  ];

  return (
    <section className="stats-section">
      <div className="stats-container">
        <h1 className="stats-heading">Rainbow at a Glance</h1>

        <div className="stats-grid">
          {statsData.map((item, index) => (
            <div className="stats-card" key={index}>
              <h2 className="stats-number">{item.number}</h2>

              <p className="stats-title">{item.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Statistics;