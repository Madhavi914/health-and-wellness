import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, Sparkles } from "lucide-react";

export interface DietFormData {
  age: number;
  gender: string;
  height_cm: number;
  weight_kg: number;
  goal: string;
  activity_level: string;
  diet_preference: string;
  allergies: string;
  meals_per_day: number;
}

interface DietPlanFormProps {
  onSubmit: (data: DietFormData) => void;
  loading: boolean;
  onCancel: () => void;
}

const inputStyle =
  "bg-[#020617]/80 text-white border border-white/20 placeholder:text-gray-400 focus:ring-2 focus:ring-cyan-400";

const selectStyle =
  "bg-[#020617]/80 text-white border border-white/20";

const DietPlanForm = ({ onSubmit, loading, onCancel }: DietPlanFormProps) => {
  const [form, setForm] = useState<DietFormData>({
    age: 25,
    gender: "",
    height_cm: 170,
    weight_kg: 70,
    goal: "",
    activity_level: "",
    diet_preference: "",
    allergies: "",
    meals_per_day: 4,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.age || form.age < 14 || form.age > 100) e.age = "Age must be 14-100";
    if (!form.gender) e.gender = "Required";
    if (!form.height_cm || form.height_cm < 100 || form.height_cm > 250)
      e.height_cm = "Height must be 100-250cm";
    if (!form.weight_kg || form.weight_kg < 30 || form.weight_kg > 300)
      e.weight_kg = "Weight must be 30-300kg";
    if (!form.goal) e.goal = "Required";
    if (!form.activity_level) e.activity_level = "Required";
    if (!form.diet_preference) e.diet_preference = "Required";

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) onSubmit(form);
  };

  const set = (key: keyof DietFormData, val: any) =>
    setForm((f) => ({ ...f, [key]: val }));

  return (
    <div className="space-y-5">

      {/* Row 1 */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label className="text-white">Age</Label>
          <Input type="number" value={form.age} onChange={(e) => set("age", +e.target.value)} className={`mt-1 ${inputStyle}`} />
        </div>

        <div>
          <Label className="text-white">Gender</Label>
          <Select value={form.gender} onValueChange={(v) => set("gender", v)}>
            <SelectTrigger className={`mt-1 ${selectStyle}`}>
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent className="bg-[#020617] text-white">
              <SelectItem value="male">Male</SelectItem>
              <SelectItem value="female">Female</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Row 2 */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label className="text-white">Height</Label>
          <Input type="number" value={form.height_cm} onChange={(e) => set("height_cm", +e.target.value)} className={`mt-1 ${inputStyle}`} />
        </div>

        <div>
          <Label className="text-white">Weight</Label>
          <Input type="number" value={form.weight_kg} onChange={(e) => set("weight_kg", +e.target.value)} className={`mt-1 ${inputStyle}`} />
        </div>
      </div>

      {/* Row 3 */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label className="text-white">Goal</Label>
          <Select value={form.goal} onValueChange={(v) => set("goal", v)}>
            <SelectTrigger className={`mt-1 ${selectStyle}`}>
              <SelectValue placeholder="Select goal" />
            </SelectTrigger>
            <SelectContent className="bg-[#020617] text-white">
              <SelectItem value="fat_loss">Fat Loss</SelectItem>
              <SelectItem value="muscle_gain">Muscle Gain</SelectItem>
              <SelectItem value="maintenance">Maintenance</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label className="text-white">Activity</Label>
          <Select value={form.activity_level} onValueChange={(v) => set("activity_level", v)}>
            <SelectTrigger className={`mt-1 ${selectStyle}`}>
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent className="bg-[#020617] text-white">
              <SelectItem value="sedentary">Sedentary</SelectItem>
              <SelectItem value="moderate">Moderate</SelectItem>
              <SelectItem value="active">Active</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Row 4 */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label className="text-white">Diet</Label>
          <Select value={form.diet_preference} onValueChange={(v) => set("diet_preference", v)}>
            <SelectTrigger className={`mt-1 ${selectStyle}`}>
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent className="bg-[#020617] text-white">
              <SelectItem value="veg">Vegetarian</SelectItem>
              <SelectItem value="non-veg">Non-Veg</SelectItem>
              <SelectItem value="vegan">Vegan</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label className="text-white">Meals</Label>
          <Select value={String(form.meals_per_day)} onValueChange={(v) => set("meals_per_day", +v)}>
            <SelectTrigger className={`mt-1 ${selectStyle}`}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-[#020617] text-white">
              {[3, 4, 5, 6].map((n) => (
                <SelectItem key={n} value={String(n)}>
                  {n} meals
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Allergies */}
      <div>
        <Label className="text-white">Allergies</Label>
        <Input
          value={form.allergies}
          onChange={(e) => set("allergies", e.target.value)}
          className={`mt-1 ${inputStyle}`}
        />
      </div>

      {/* Buttons */}
      <div className="flex gap-3 pt-2">
        <Button variant="outline" onClick={onCancel} className="flex-1 text-white border-white/30">
          Cancel
        </Button>

        <Button onClick={handleSubmit} className="flex-1 bg-gradient-to-r from-cyan-400 to-green-400 text-black">
          {loading ? <Loader2 className="animate-spin w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
          Generate Plan
        </Button>
      </div>
    </div>
  );
};

export default DietPlanForm;