import classes from './Chip.module.css';

interface ChipProps {
  label: string;
  className?: string;
}

export default function Chip({ label, className }: ChipProps) {
  return <span className={`${classes.chip} ${className ?? ''}`}>{label}</span>;
}
