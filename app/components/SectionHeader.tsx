type UnderlineColor = "teal" | "orange" | "red" | "green";

interface SectionHeaderProps {
  id: string;
  title: string;
  underlineColor: UnderlineColor;
  description?: string;
  descriptionClassName?: string;
}

export default function SectionHeader({
  id,
  title,
  underlineColor,
  description,
  descriptionClassName = "section-intro",
}: SectionHeaderProps) {
  return (
    <div className="section-header">
      <h2 id={id}>
        <span className={`title-underline title-underline--${underlineColor}`}>{title}</span>
      </h2>
      {description && <p className={descriptionClassName}>{description}</p>}
    </div>
  );
}
