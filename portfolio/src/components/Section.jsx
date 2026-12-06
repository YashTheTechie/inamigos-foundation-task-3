export default function Section({ id, title, lead, children }) {
  return (
    <section id={id}>
      <div className="wrap">
        <h2 className="sec">{title}</h2>
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
    </section>
  );
}