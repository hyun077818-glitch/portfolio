import { BookOpen, Feather } from 'lucide-react';

export default function Shelf({ shelf }) {
  return (
    <section id="shelf" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">{shelf.sectionTag}</span>
          <h2 className="section-title">{shelf.title}</h2>
          <p className="section-subtitle">{shelf.subtitle}</p>
        </div>

        <div className="shelf-grid reveal">
          {shelf.items.map((item) => {
            const isPoem = item.type.includes('POEM');
            const Icon = isPoem ? Feather : BookOpen;

            return (
              <article key={item.title} className="card shelf-card">
                <div className="card-kicker">
                  <Icon size={15} />
                  <span>{item.type}</span>
                </div>
                <h3 className="shelf-title">{item.title}</h3>
                <p className="shelf-creator">{item.creator}</p>
                <p className="shelf-note">{item.note}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
