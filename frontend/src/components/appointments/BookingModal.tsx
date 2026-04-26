import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { CalendarIcon, MapPin, Clock, X } from "lucide-react";
import { api } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

interface NearbyDoctor {
  name: string;
  address: string;
  phone: string | null;
  rating: number | null;
  ratingCount: number;
  type: string;
  isOpen: boolean | null;
  distance: number;
  latitude: number;
  longitude: number;
}

interface BookingModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  doctor: NearbyDoctor | null;
  userId: string;
  onBooked: () => void;
}

const TIME_SLOTS = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "12:00", "12:30", "13:00", "13:30", "14:00", "14:30",
  "15:00", "15:30", "16:00", "16:30", "17:00", "17:30",
];

const BookingModal = ({ open, onOpenChange, doctor, userId, onBooked }: BookingModalProps) => {
  const { toast } = useToast();
  const [date, setDate] = useState<Date>();
  const [time, setTime] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleBook = async () => {
    if (!date || !time || !doctor) return;

    setSubmitting(true);
    try {
      const appointmentDate = new Date(`${format(date, "yyyy-MM-dd")}T${time}`).toISOString();
      const doctorNotes = `Doctor: ${doctor.name} | ${doctor.address}${doctor.phone ? ` | Phone: ${doctor.phone}` : ""}${notes ? `\n${notes}` : ""}`;

      const { error } = await api.post("/appointments", {
        professional_id: userId,
        appointment_date: appointmentDate,
        duration_minutes: 30,
        notes: doctorNotes,
      });

      if (error) throw new Error(error.message);

      toast({ title: "Appointment booked! 📅", description: `${doctor.name} on ${format(date, "PPP")} at ${time}` });
      onOpenChange(false);
      setDate(undefined);
      setTime("");
      setNotes("");
      onBooked();
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  if (!doctor) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Book Appointment</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Doctor info */}
          <div className="bg-primary/5 border border-primary/20 rounded-xl p-3">
            <p className="font-semibold text-foreground">{doctor.name}</p>
            <p className="text-xs text-muted-foreground">{doctor.type}</p>
            <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
              <MapPin className="w-3 h-3" /> {doctor.address}
            </p>
          </div>

          {/* Date picker */}
          <div>
            <label className="text-sm font-medium text-foreground">Select Date</label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn("w-full justify-start text-left font-normal mt-1", !date && "text-muted-foreground")}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, "PPP") : "Pick a date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  disabled={(d) => d < new Date()}
                  initialFocus
                  className="p-3 pointer-events-auto"
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Time slots */}
          <div>
            <label className="text-sm font-medium text-foreground flex items-center gap-1">
              <Clock className="w-4 h-4" /> Select Time
            </label>
            <div className="grid grid-cols-4 gap-1.5 mt-1.5">
              {TIME_SLOTS.map((slot) => (
                <button
                  key={slot}
                  onClick={() => setTime(slot)}
                  className={cn(
                    "text-xs py-1.5 px-2 rounded-lg border transition-colors",
                    time === slot
                      ? "bg-primary text-primary-foreground border-primary"
                      : "border-border text-foreground hover:border-primary/40"
                  )}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          <Textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Notes (optional)"
            rows={2}
          />

          <Button onClick={handleBook} disabled={!date || !time || submitting} className="w-full">
            {submitting ? "Booking..." : "Confirm Booking"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default BookingModal;
