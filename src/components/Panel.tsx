import type { ReactNode } from 'react';

export function Panel({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return <section className={`panel ${className}`.trim()}>{children}</section>;
}

export function Tag({
  children,
  tone = 'default',
}: {
  children: ReactNode;
  tone?: 'default' | 'cyan' | 'magenta' | 'yellow' | 'green';
}) {
  return <span className={`tag tag-${tone}`}>{children}</span>;
}

export function ScreenHeader({
  eyebrow,
  title,
  icon,
  tags = [],
}: {
  eyebrow: string;
  title: string;
  icon?: string;
  tags?: string[];
}) {
  return (
    <header className="screen-head">
      <div className="screen-tags">
        <Tag tone="cyan">{eyebrow}</Tag>
        {tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>
      <h2 className="screen-title">
        {icon ? (
          <span className="screen-icon" aria-hidden="true">
            {icon}
          </span>
        ) : null}
        {title}
      </h2>
    </header>
  );
}
