import React, { useState } from 'react';
import { X, Calendar as CalendarIcon, Clock, Award, CheckCircle2, ChevronLeft, ChevronRight, Car } from 'lucide-react';
import { VEHICLES_DATA } from '../data/mockData';

interface BookingCalendarModalProps {
  onClose: () => void;
  onRequestReservation: (vehicleName: string, startDate: string, endDate: string) => void;
}

export const BookingCalendarModal: React.FC<BookingCalendarModalProps> = ({
  onClose,
  onRequestReservation
}) => {
  const [selectedVehicleId, setSelectedVehicleId] = useState('mercedes-s-class');
  const [selectedDates, setSelectedDates] = useState<number[]>([12, 13, 14, 15, 16]); // Default mock selection
  const [currentMonth, setCurrentMonth] = useState('June 2025');
  const [bookedConfirmed, setBookedConfirmed] = useState(false);

  const vehicle = VEHICLES_DATA.find((v) => v.id === selectedVehicleId) || VEHICLES_DATA[0];

  const daysInMonth = Array.from({ length: 30 }, (_, i) => i + 1);

  const handleDateClick = (day: number) => {
    if (selectedDates.includes(day)) {
      setSelectedDates(selectedDates.filter((d) => d !== day));
    } else {
      if (selectedDates.length >= 15) {
        alert('Max 15 days at a stretch per booking allocation.');
        return;
      }
      setSelectedDates([...selectedDates, day].sort((a, b) => a - b));
    }
  };

  const handleCheckAvailability = () => {
    if (selectedDates.length === 0) {
      alert('Please select at least one date on the calendar.');
      return;
    }
    setBookedConfirmed(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
      <div className="relative w-full max-w-2xl bg-[#121317] border border-[#C8A045]/40 rounded-3xl p-6 sm:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.9)] max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!bookedConfirmed ? (
          <>
            {/* Header */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-[#C8A045]/10 border border-[#C8A045]/40 flex items-center justify-center text-[#C8A045]">
                <CalendarIcon className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">Member Date Reservation</h2>
                <p className="text-xs text-neutral-400 font-light">Select your preferred usage dates</p>
              </div>
            </div>

            {/* Vehicle Card Selection Header */}
            <div className="bg-[#181920] border border-white/10 rounded-2xl p-4 mb-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Car className="w-5 h-5 text-[#C8A045]" />
                <div>
                  <div className="text-sm font-bold text-white">{vehicle.name}</div>
                  <div className="text-[10px] text-[#C8A045] font-mono uppercase">KA 01 AB 0001 • Bengaluru Hub</div>
                </div>
              </div>

              <select
                value={selectedVehicleId}
                onChange={(e) => setSelectedVehicleId(e.target.value)}
                className="bg-[#121317] border border-[#C8A045]/40 text-xs text-white rounded-lg px-3 py-1.5 focus:outline-none"
              >
                {VEHICLES_DATA.map((v) => (
                  <option key={v.id} value={v.id}>{v.name}</option>
                ))}
              </select>
            </div>

            {/* Calendar Controls */}
            <div className="bg-[#181920] border border-white/5 rounded-2xl p-5 mb-6">
              
              <div className="flex items-center justify-between mb-4">
                <button className="p-1.5 rounded-lg bg-black/40 text-neutral-400 hover:text-white">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-sm font-bold text-white tracking-wider uppercase font-mono">{currentMonth}</span>
                <button className="p-1.5 rounded-lg bg-black/40 text-neutral-400 hover:text-white">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Day Headers */}
              <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-2">
                <span>Sun</span>
                <span>Mon</span>
                <span>Tue</span>
                <span>Wed</span>
                <span>Thu</span>
                <span>Fri</span>
                <span>Sat</span>
              </div>

              {/* Grid Days */}
              <div className="grid grid-cols-7 gap-1 text-center">
                {daysInMonth.map((day) => {
                  const isSelected = selectedDates.includes(day);
                  return (
                    <button
                      key={day}
                      onClick={() => handleDateClick(day)}
                      className={`h-9 rounded-lg text-xs font-semibold transition-all flex items-center justify-center ${
                        isSelected
                          ? 'bg-[#C8A045] text-black font-bold shadow-[0_0_10px_rgba(200,160,69,0.5)] scale-105'
                          : 'bg-[#121317] text-neutral-300 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] text-neutral-400">
                <span>Selected: <strong className="text-white">{selectedDates.length} Days</strong></span>
                <span className="text-[#C8A045] font-mono">Max 15 Consecutive Days</span>
              </div>

            </div>

            {/* 3 Key Rules Badges (Screenshot 3 match) */}
            <div className="grid grid-cols-3 gap-2 mb-6 text-[10px]">
              <div className="bg-[#181920] border border-white/5 rounded-xl p-2.5 text-center">
                <CalendarIcon className="w-3.5 h-3.5 text-[#C8A045] mx-auto mb-1" />
                <span className="text-neutral-300 block font-medium">Up to 60 Days Advance</span>
              </div>
              <div className="bg-[#181920] border border-white/5 rounded-xl p-2.5 text-center">
                <Clock className="w-3.5 h-3.5 text-[#C8A045] mx-auto mb-1" />
                <span className="text-neutral-300 block font-medium">Max 15 Days Stretch</span>
              </div>
              <div className="bg-[#181920] border border-white/5 rounded-xl p-2.5 text-center">
                <Award className="w-3.5 h-3.5 text-[#C8A045] mx-auto mb-1" />
                <span className="text-neutral-300 block font-medium">Chauffeur Included</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleCheckAvailability}
                className="flex-1 py-3.5 rounded-xl bg-[#C8A045] hover:bg-[#dfb858] text-black font-bold text-xs tracking-widest uppercase shadow-[0_0_20px_rgba(200,160,69,0.3)] transition-all"
              >
                CHECK AVAILABILITY & RESERVE
              </button>
              <button
                onClick={onClose}
                className="py-3.5 px-6 rounded-xl border border-white/10 text-neutral-300 hover:text-white text-xs font-semibold tracking-wider uppercase"
              >
                CANCEL
              </button>
            </div>
          </>
        ) : (
          /* Success State */
          <div className="py-8 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-[#C8A045]/20 border-2 border-[#C8A045] text-[#C8A045] flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(200,160,69,0.4)]">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <h3 className="text-2xl font-bold text-white mb-2">Slot Reserved Provisionally</h3>
              <p className="text-xs text-neutral-300 max-w-md mx-auto leading-relaxed">
                Your reservation request for <strong className="text-[#C8A045]">{vehicle.name}</strong> for {selectedDates.length} days in {currentMonth} has been logged.
              </p>
            </div>

            <div className="bg-[#181920] border border-white/10 rounded-2xl p-4 text-xs space-y-2 text-left max-w-sm mx-auto">
              <div className="flex justify-between text-neutral-400">
                <span>Vehicle:</span>
                <span className="text-white font-medium">{vehicle.name}</span>
              </div>
              <div className="flex justify-between text-neutral-400">
                <span>Selected Dates:</span>
                <span className="text-[#C8A045] font-mono">{selectedDates.join(', ')} June</span>
              </div>
              <div className="flex justify-between text-neutral-400">
                <span>Chauffeur Service:</span>
                <span className="text-emerald-400 font-medium">Included</span>
              </div>
            </div>

            <button
              onClick={() => {
                setBookedConfirmed(false);
                onClose();
                onRequestReservation(vehicle.name, `${selectedDates[0]} June`, `${selectedDates[selectedDates.length-1]} June`);
              }}
              className="px-8 py-3.5 rounded-xl bg-[#C8A045] text-black font-bold text-xs tracking-widest uppercase shadow-lg"
            >
              COMPLETE MEMBERSHIP APPLICATION
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
