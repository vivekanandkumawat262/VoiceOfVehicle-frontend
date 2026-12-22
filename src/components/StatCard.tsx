
import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  color: string;
  subtitle?: string;
}

function StatCard({
  title,
  value,
  icon: Icon,
  color,
  subtitle
}: StatCardProps) {
  return (
    <div className="stat-card">
      <div>
        <p>{title}</p>
        <h2>{value}</h2>
        {subtitle && <small>{subtitle}</small>}
      </div>

      <div className={`stat-icon ${color}`}>
        <Icon size={25} />
      </div>
    </div>
  );
}

export default StatCard;
