type TagColor = 'green' | 'gold' | 'terracotta' | 'neutral';

const CLASS: Record<TagColor, string> = {
  green: 'byo-tag-green',
  gold: 'byo-tag-gold',
  terracotta: 'byo-tag-terracotta',
  neutral: 'byo-tag-neutral',
};

export function Tag({
  label,
  color = 'neutral',
}: {
  label: string;
  color?: TagColor;
}) {
  return <span className={`byo-tag ${CLASS[color]}`}>{label}</span>;
}
