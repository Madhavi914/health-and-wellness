import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, Sparkles } from "lucide-react";

export interface WorkoutFormData {
  experience: string;
  goal: string;
  days_per_week: number;
  workout_duration: number;
  equipment: string;
  injuries: string;
}

interface WorkoutPlanFormProps {
  onSubmit: (data: WorkoutFormData) => void;
  loading: boolean;
  onCancel: () => void;
}

const WorkoutPlanForm = ({ onSubmit, loading, onCancel }: WorkoutPlanFormProps) => {
  const [form, setForm] = useState<WorkoutFormData>({
    experience: "",
    goal: "",
    days_per_week: 4,
    workout_duration: 60,
    equipment: "",
    injuries: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.experience) e.experience = "Required";
    if (!form.goal) e.goal = "Required";
    if (!form.equipment) e.equipment = "Required";
    if (form.workout_duration < 15 || form.workout_duration > 180)
      e.workout_duration = "15-180 minutes";

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    console.log("Workout form:", form);
    if (validate()) onSubmit(form);
  };

  const set = (key: keyof WorkoutFormData, val: any) =>
    setForm((f) => ({ ...f, [key]: val }));

  // 🔥 COMMON INPUT STYLE (fixes visibility)
  const inputStyle =
    "mt-1 bg-white/10 text-white placeholder:text-gray-400 border border-white/20 focus:border-cyan-400 focus:ring-cyan-400";

  const selectStyle =
    "mt-1 bg-white/10 text-white border border-white/20 focus:ring-cyan-400";

  return (
    <div className="space-y-5 animate-in fade-in slide-in-from-bottom-2 duration-300">

      {/* ROW 1 */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label className="text-sm font-medium text-white">Experience Level</Label>
          <Select value={form.experience} onValueChange={(v) => set("experience", v)}>
            <SelectTrigger className={selectStyle}>
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent className="bg-[#0f172a] text-white border border-white/10">
              <SelectItem value="beginner">Beginner</SelectItem>
              <SelectItem value="intermediate">Intermediate</SelectItem>
              <SelectItem value="advanced">Advanced</SelectItem>
            </SelectContent>
          </Select>
          {errors.experience && <p className="text-xs text-red-400 mt-1">{errors.experience}</p>}
        </div>

        <div>
          <Label className="text-sm font-medium text-white">Goal</Label>
          <Select value={form.goal} onValueChange={(v) => set("goal", v)}>
            <SelectTrigger className={selectStyle}>
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent className="bg-[#0f172a] text-white border border-white/10">
              <SelectItem value="fat_loss">Fat Loss</SelectItem>
              <SelectItem value="muscle_gain">Muscle Gain</SelectItem>
              <SelectItem value="strength">Strength</SelectItem>
            </SelectContent>
          </Select>
          {errors.goal && <p className="text-xs text-red-400 mt-1">{errors.goal}</p>}
        </div>
      </div>

      {/* ROW 2 */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label className="text-sm font-medium text-white">Days Per Week</Label>
          <Select value={String(form.days_per_week)} onValueChange={(v) => set("days_per_week", +v)}>
            <SelectTrigger className={selectStyle}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-[#0f172a] text-white border border-white/10">
              {[3, 4, 5, 6].map((n) => (
                <SelectItem key={n} value={String(n)}>
                  {n} days
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label className="text-sm font-medium text-white">Duration (min)</Label>
          <Input
            type="number"
            value={form.workout_duration}
            onChange={(e) => set("workout_duration", +e.target.value)}
            className={inputStyle}
          />
          {errors.workout_duration && (
            <p className="text-xs text-red-400 mt-1">{errors.workout_duration}</p>
          )}
        </div>
      </div>

      {/* EQUIPMENT */}
      <div>
        <Label className="text-sm font-medium text-white">Available Equipment</Label>
        <Select value={form.equipment} onValueChange={(v) => set("equipment", v)}>
          <SelectTrigger className={selectStyle}>
            <SelectValue placeholder="Select equipment" />
          </SelectTrigger>
          <SelectContent className="bg-[#0f172a] text-white border border-white/10">
            <SelectItem value="home">Home (bodyweight only)</SelectItem>
            <SelectItem value="dumbbells">Dumbbells + Bench</SelectItem>
            <SelectItem value="full_gym">Full Gym</SelectItem>
          </SelectContent>
        </Select>
        {errors.equipment && <p className="text-xs text-red-400 mt-1">{errors.equipment}</p>}
      </div>

      {/* INJURIES */}
      <div>
        <Label className="text-sm font-medium text-white">
          Injuries / Limitations (optional)
        </Label>
        <Input
          placeholder="e.g. bad knees, shoulder injury..."
          value={form.injuries}
          onChange={(e) => set("injuries", e.target.value)}
          className={inputStyle}
        />
      </div>

      {/* BUTTONS */}
      <div className="flex gap-3 pt-2">
        <Button
          variant="outline"
          onClick={onCancel}
          disabled={loading}
          className="flex-1 bg-white/10 text-white border border-white/20 hover:bg-white/20"
        >
          Cancel
        </Button>

        <Button
          onClick={handleSubmit}
          disabled={loading}
          className="flex-1 gap-2 bg-gradient-to-r from-cyan-500 to-green-500 text-white"
        >
          {loading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Sparkles className="w-4 h-4" />
          )}
          {loading ? "Generating..." : "Generate Plan"}
        </Button>
      </div>
    </div>
  );
};

export default WorkoutPlanForm;