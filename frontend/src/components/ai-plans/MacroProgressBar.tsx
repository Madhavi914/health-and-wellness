interface MacroProgressBarProps {
  label: string;
  current: number;
  target: number;
  unit?: string;
  color: string;
}

const MacroProgressBar = ({ label, current, target, unit = "g", color }: MacroProgressBarProps) => {
  const pct = Math.min((current / target) * 100, 100);

  return (
    <div className="space-y-1">
      <div className="flex justify-between text-sm">
        <span className="font-medium text-foreground">{label}</span>
        <span className="text-muted-foreground">
          {current}{unit} / {target}{unit}
        </span>
      </div>
      <div className="h-2.5 rounded-full bg-muted overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
};

export default MacroProgressBar;
