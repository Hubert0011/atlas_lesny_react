export default function CardItem({ item, onSelect }) {
  return (
    <article
      className="card"
      data-category={item.category}
      style={{ cursor: 'pointer' }}
      onClick={() => onSelect(item)}
    >
      <img src={item.image} alt={`${item.name} w polskim lesie`} loading="lazy" />
      <div className="card-content">
        <h2>{item.name}</h2>
        <span className="latin-name">{item.latin}</span>
        <p>{item.desc.substring(0, 60)}...</p>
      </div>
    </article>
  );
}