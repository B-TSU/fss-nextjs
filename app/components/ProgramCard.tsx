interface ProgramCardProps {
  title: string;
  description: string;
  href: string;
  color: string;
}

export default function ProgramCard({ title, description, href, color }: ProgramCardProps) {
  return (
    <li className="program-card">
      <div className="card-img" style={{ background: color }} aria-hidden="true">
        <span>Image Placeholder</span>
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
      <a href={href} className="card-link" aria-label={`Learn more about ${title}`}>
        Learn More <span aria-hidden="true">→</span>
      </a>
    </li>
  );
}
