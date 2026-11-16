import React, { useState, useEffect } from 'react';
import { api, Booking, TripBooking } from '../api/client';
import { StatusBadge } from '../components/StatusBadge';
import { Modal } from '../components/Modal';
import {
  Car,
  MapPin,
  Clock,
  ArrowRight,
  Search,
  CheckCircle2,
  AlertCircle,
  Loader2
} from 'lucide-react';

interface MyRidesPageProps {
  navigate: (path: string) => void;
  initialTab?: 'daily' | 'outstation' | 'all';
}

const TRIP_STATUS_LABELS: Record<string, { label: string; color: string }> = {
  NEW:       { label: 'New Request',   color: 'bg-[#202023] text-[#A1A1AA] border border-[#303034]' },
  CONTACTED: { label: 'Contacted',     color: 'bg-blue-950/40 text-blue-400 border border-blue-800' },
  CONFIRMED: { label: 'Confirmed',     color: 'bg-[#C6FF3D]/10 text-[#C6FF3D] border border-[#C6FF3D]/30' },
  COMPLETED: { label: 'Completed',     color: 'bg-emerald-950/40 text-emerald-400 border border-emerald-800' },
  CANCELLED: { label: 'Cancelled',     color: 'bg-rose-950/40 text-rose-400 border border-rose-800' },
};

export const MyRidesPage: React.FC<MyRidesPageProps> = ({ navigate, initialTab = 'daily' }) => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [trips, setTrips] = useState<TripBooking[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Main Tabs: All Rides, Daily Rides, Outstation Trips
  const [mainTab, setMainTab] = useState<'all' | 'daily' | 'outstation'>(initialTab);

  useEffect(() => {
    if (initialTab) {
      setMainTab(initialTab);
    }
  }, [initialTab]);

  // Sub-filter for Daily Rides
  const [dailyFilterTab, setDailyFilterTab] = useState<'all' | 'active' | 'completed' | 'cancelled'>('all');

  // Sub-filter for All Rides
  const [allRidesSubfilter, setAllRidesSubfilter] = useState<'all' | 'daily' | 'outstation'>('all');

  const [searchQuery, setSearchQuery] = useState('');

  // Cancellation modal state for daily rides
  const [selectedBookingToCancel, setSelectedBookingToCancel] = useState<Booking | null>(null);
  const [isCancelling, setIsCancelling] = useState(false);

  // Outstation confirmation state
  const [tripConfirmingId, setTripConfirmingId] = useState<number | null>(null);
  const [tripFeedbackSuccess, setTripFeedbackSuccess] = useState<string | null>(null);
  const [tripFeedbackError, setTripFeedbackError] = useState<string | null>(null);

  useEffect(() => {
    loadAllRides();
  }, []);

  const loadAllRides = async () => {
    setIsLoading(true);
    try {
      const [bookingsRes, tripsRes] = await Promise.all([
        api.bookings.getMyBookings(),
        api.tripBookings.getMy()
      ]);
      if (bookingsRes.success && bookingsRes.data) {
        setBookings(bookingsRes.data);
      }
      if (tripsRes.success && tripsRes.data) {
        setTrips(tripsRes.data);
      }
    } catch {
      // Keep existing state on error
    } finally {
      setIsLoading(false);
    }
  };

  const handleConfirmCancel = async () => {
    if (!selectedBookingToCancel) return;
    setIsCancelling(true);
    const res = await api.bookings.cancel(selectedBookingToCancel.id);
    setIsCancelling(false);
    setSelectedBookingToCancel(null);

    if (res.success) {
      loadAllRides();
    }
  };

  const handleTripConfirm = async (tripId: number) => {
    setTripConfirmingId(tripId);
    setTripFeedbackSuccess(null);
    setTripFeedbackError(null);
    try {
      const res = await api.tripBookings.confirmTrip(tripId);
      if (res.success) {
        setTripFeedbackSuccess('Trip quote accepted! Please make payment directly to the owner via UPI or Bank Transfer.');
        const updated = await api.tripBookings.getMy();
        if (updated.success && updated.data) {
          setTrips(updated.data);
        }
      } else {
        setTripFeedbackError(res.error || 'Failed to accept quote.');
      }
    } catch (err: any) {
      setTripFeedbackError(err?.message || 'Failed to accept quote.');
    } finally {
      setTripConfirmingId(null);
    }
  };

  // Filtered Daily Bookings
  const filteredDailyBookings = bookings.filter((b) => {
    if (dailyFilterTab === 'active') {
      if (!['Searching for Auto', 'Driver Assigned', 'Driver Arriving', 'Ride Started'].includes(b.status)) {
        return false;
      }
    } else if (dailyFilterTab === 'completed') {
      if (b.status !== 'Ride Completed') return false;
    } else if (dailyFilterTab === 'cancelled') {
      if (b.status !== 'Cancelled') return false;
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        b.booking_reference.toLowerCase().includes(q) ||
        b.pickup_address.toLowerCase().includes(q) ||
        b.destination_address.toLowerCase().includes(q)
      );
    }

    return true;
  });

  // Filtered Outstation Trips
  const filteredTrips = trips.filter((t) => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const destMatch = Array.isArray(t.trip_destinations)
        ? t.trip_destinations.some((d) => d.name.toLowerCase().includes(q))
        : false;
      return (
        t.booking_reference.toLowerCase().includes(q) ||
        t.trip_place.toLowerCase().includes(q) ||
        destMatch
      );
    }
    return true;
  });

  // Combined All Rides list
  const combinedAllRides: Array<
    | { kind: 'daily'; item: Booking; timestamp: number }
    | { kind: 'outstation'; item: TripBooking; timestamp: number }
  > = [
    ...bookings.map((b) => ({
      kind: 'daily' as const,
      item: b,
      timestamp: new Date(b.created_at || b.pickup_datetime).getTime()
    })),
    ...trips.map((t) => ({
      kind: 'outstation' as const,
      item: t,
      timestamp: new Date(t.created_at).getTime()
    }))
  ]
    .filter((entry) => {
      if (allRidesSubfilter === 'daily') return entry.kind === 'daily';
      if (allRidesSubfilter === 'outstation') return entry.kind === 'outstation';
      return true;
    })
    .filter((entry) => {
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      if (entry.kind === 'daily') {
        const b = entry.item;
        return (
          b.booking_reference.toLowerCase().includes(q) ||
          b.pickup_address.toLowerCase().includes(q) ||
          b.destination_address.toLowerCase().includes(q)
        );
      } else {
        const t = entry.item;
        const destMatch = Array.isArray(t.trip_destinations)
          ? t.trip_destinations.some((d) => d.name.toLowerCase().includes(q))
          : false;
        return (
          t.booking_reference.toLowerCase().includes(q) ||
          t.trip_place.toLowerCase().includes(q) ||
          destMatch
        );
      }
    })
    .sort((a, b) => b.timestamp - a.timestamp);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8 bg-[#0B0B0D] text-white safe-bottom">

      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-[#303034]">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#171719] border border-[#303034] text-[#C6FF3D] text-xs font-bold uppercase mb-2">
            <span className="w-2 h-2 rounded-full bg-[#C6FF3D]" />
            <Clock className="w-3.5 h-3.5 text-[#C6FF3D]" />
            <span>
              {mainTab === 'daily' && 'Daily Auto Rides'}
              {mainTab === 'outstation' && 'Outstation Car Trips'}
              {mainTab === 'all' && 'All Bookings History'}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            {mainTab === 'daily' && 'My Daily Rides'}
            {mainTab === 'outstation' && 'My Outstation Trips'}
            {mainTab === 'all' && 'All Rides & Outstation Trips'}
          </h1>
          <p className="text-xs text-[#A1A1AA] mt-1">
            {mainTab === 'daily' && 'Review your city auto-rickshaw journeys, track active rides, and inspect payment receipts'}
            {mainTab === 'outstation' && 'Track outstation car requests, review owner quotes, and verify manual payment receipts'}
            {mainTab === 'all' && 'Comprehensive chronological record of all your auto rides and outstation car journeys'}
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          {mainTab === 'outstation' ? (
            <button
              onClick={() => navigate('/dashboard?tab=trips')}
              className="px-5 py-2.5 bg-[#C6FF3D] hover:bg-[#B5F028] text-[#0B0B0D] font-black text-xs rounded-xl shadow-glow-lime transition-all active:scale-95 flex items-center justify-center gap-2 min-h-[42px] cursor-pointer"
            >
              <span>🚗</span>
              <span>Plan a Trip</span>
            </button>
          ) : (
            <button
              onClick={() => navigate('/book')}
              className="px-5 py-2.5 bg-[#C6FF3D] hover:bg-[#B5F028] text-[#0B0B0D] font-black text-xs rounded-xl shadow-glow-lime transition-all active:scale-95 flex items-center justify-center gap-2 min-h-[42px] cursor-pointer"
            >
              <Car className="w-4 h-4 text-[#0B0B0D]" />
              <span>Book Auto</span>
            </button>
          )}
        </div>
      </div>

      {/* Main 3-Panel Switcher */}
      <div className="bg-[#171719] rounded-2xl p-2 sm:p-3 border border-[#303034] flex flex-col md:flex-row items-center justify-between gap-3 shadow-subtle">
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto scrollbar-none">
          <button
            type="button"
            onClick={() => {
              setMainTab('daily');
              navigate('/my-daily-rides');
            }}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
              mainTab === 'daily'
                ? 'bg-[#C6FF3D] text-[#0B0B0D] font-black shadow-xs'
                : 'text-[#A1A1AA] hover:text-white bg-[#202023] border border-[#303034]'
            }`}
          >
            <span>🛺 My Daily Rides</span>
            <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${
              mainTab === 'daily' ? 'bg-[#0B0B0D]/20 text-[#0B0B0D]' : 'bg-[#171719] text-[#A1A1AA]'
            }`}>
              {bookings.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setMainTab('outstation');
              navigate('/my-outstation-trips');
            }}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
              mainTab === 'outstation'
                ? 'bg-[#C6FF3D] text-[#0B0B0D] font-black shadow-xs'
                : 'text-[#A1A1AA] hover:text-white bg-[#202023] border border-[#303034]'
            }`}
          >
            <span>🚗 My Outstation Trips</span>
            <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${
              mainTab === 'outstation' ? 'bg-[#0B0B0D]/20 text-[#0B0B0D]' : 'bg-[#171719] text-[#A1A1AA]'
            }`}>
              {trips.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setMainTab('all');
              navigate('/all-rides');
            }}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
              mainTab === 'all'
                ? 'bg-[#C6FF3D] text-[#0B0B0D] font-black shadow-xs'
                : 'text-[#A1A1AA] hover:text-white bg-[#202023] border border-[#303034]'
            }`}
          >
            <span>📋 All Rides</span>
            <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${
              mainTab === 'all' ? 'bg-[#0B0B0D]/20 text-[#0B0B0D]' : 'bg-[#171719] text-[#A1A1AA]'
            }`}>
              {bookings.length + trips.length}
            </span>
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-[#A1A1AA]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by ID, route, place..."
            className="w-full pl-9 pr-4 py-2 bg-[#202023] border border-[#303034] rounded-xl text-xs focus:outline-none focus:border-[#C6FF3D] font-medium text-white placeholder-[#71717A]"
          />
        </div>
      </div>

      {/* Global Feedback Banner */}
      {tripFeedbackSuccess && (
        <div className="p-3.5 bg-emerald-950/40 border border-emerald-800 text-emerald-300 text-xs rounded-2xl flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
          <span>{tripFeedbackSuccess}</span>
        </div>
      )}
      {tripFeedbackError && (
        <div className="p-3.5 bg-rose-950/40 border border-rose-800 text-rose-300 text-xs rounded-2xl flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
          <span>{tripFeedbackError}</span>
        </div>
      )}

      {/* Loading State */}
      {isLoading ? (
        <div className="py-20 text-center text-xs text-[#A1A1AA] flex flex-col items-center gap-3">
          <Loader2 className="w-6 h-6 animate-spin text-[#C6FF3D]" />
          <span>Loading your journeys...</span>
        </div>
      ) : (
        <>
          {/* ============================================================== */}
          {/* PANEL A: DAILY RIDES ONLY                                     */}
          {/* ============================================================== */}
          {mainTab === 'daily' && (
            <div className="space-y-4">
              {/* Daily Filter Bar */}
              <div className="flex overflow-x-auto scrollbar-none rounded-xl bg-[#171719] p-1 text-xs font-bold w-full md:w-auto border border-[#303034] self-start">
                <button
                  type="button"
                  onClick={() => setDailyFilterTab('all')}
                  className={`px-4 py-1.5 rounded-lg transition-all whitespace-nowrap text-center cursor-pointer ${
                    dailyFilterTab === 'all' ? 'bg-[#C6FF3D] text-[#0B0B0D] font-black' : 'text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  All ({bookings.length})
                </button>
                <button
                  type="button"
                  onClick={() => setDailyFilterTab('active')}
                  className={`px-4 py-1.5 rounded-lg transition-all whitespace-nowrap text-center cursor-pointer ${
                    dailyFilterTab === 'active' ? 'bg-[#C6FF3D] text-[#0B0B0D] font-black' : 'text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  Active
                </button>
                <button
                  type="button"
                  onClick={() => setDailyFilterTab('completed')}
                  className={`px-4 py-1.5 rounded-lg transition-all whitespace-nowrap text-center cursor-pointer ${
                    dailyFilterTab === 'completed' ? 'bg-[#C6FF3D] text-[#0B0B0D] font-black' : 'text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  Completed
                </button>
                <button
                  type="button"
                  onClick={() => setDailyFilterTab('cancelled')}
                  className={`px-4 py-1.5 rounded-lg transition-all whitespace-nowrap text-center cursor-pointer ${
                    dailyFilterTab === 'cancelled' ? 'bg-[#C6FF3D] text-[#0B0B0D] font-black' : 'text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  Cancelled
                </button>
              </div>

              {filteredDailyBookings.length === 0 ? (
                <div className="bg-[#171719] rounded-3xl p-8 sm:p-12 text-center border border-[#303034] shadow-card space-y-3">
                  <div className="text-4xl">🛺</div>
                  <h3 className="text-base font-bold text-white">No daily rides found</h3>
                  <p className="text-xs text-[#A1A1AA] max-w-sm mx-auto">
                    {searchQuery ? 'No auto bookings match your search query.' : 'You have not booked any auto rides in this category.'}
                  </p>
                  <button
                    onClick={() => navigate('/book')}
                    className="mt-2 px-5 py-2.5 bg-[#C6FF3D] hover:bg-[#B5F028] text-[#0B0B0D] font-black text-xs rounded-xl shadow-glow-lime cursor-pointer"
                  >
                    Book an Auto Now
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredDailyBookings.map((ride) => {
                    const isEligibleForCancel = !['Ride Completed', 'Cancelled'].includes(ride.status);
                    return (
                      <div
                        key={ride.id}
                        className="bg-[#171719] rounded-3xl p-5 sm:p-6 shadow-card border border-[#303034] hover:border-[#C6FF3D]/50 transition-all flex flex-col justify-between gap-4"
                      >
                        <div>
                          <div className="flex items-center justify-between pb-3 border-b border-[#303034] gap-2">
                            <div className="flex items-center gap-2 min-w-0">
                              <span className="font-mono font-black text-xs sm:text-sm text-white break-all">
                                {ride.booking_reference}
                              </span>
                              <span className="text-[11px] text-[#A1A1AA] whitespace-nowrap">
                                • {new Date(ride.pickup_datetime).toLocaleDateString()}
                              </span>
                            </div>
                            <StatusBadge status={ride.status} size="sm" />
                          </div>

                          {/* Route points */}
                          <div className="mt-4 space-y-2.5 text-xs bg-[#202023] p-3.5 rounded-2xl border border-[#303034]">
                            <div className="flex items-start gap-2.5">
                              <div className="w-2.5 h-2.5 rounded-full bg-[#C6FF3D] mt-1 flex-shrink-0 ring-4 ring-[#C6FF3D]/20" />
                              <div className="flex-1 min-w-0">
                                <div className="text-[10px] text-[#A1A1AA] uppercase font-semibold">Pickup</div>
                                <div className="font-semibold text-white break-words">{ride.pickup_address}</div>
                              </div>
                            </div>

                            <div className="flex items-start gap-2.5">
                              <div className="w-2.5 h-2.5 bg-white mt-1 flex-shrink-0 ring-4 ring-white/20 rounded-xs" />
                              <div className="flex-1 min-w-0">
                                <div className="text-[10px] text-[#A1A1AA] uppercase font-semibold">Destination</div>
                                <div className="font-semibold text-white break-words">{ride.destination_address}</div>
                              </div>
                            </div>
                          </div>

                          {/* Route Fare and passengers */}
                          <div className="mt-4 pt-3 border-t border-[#303034] flex flex-wrap items-center justify-between gap-2 text-xs">
                            <div>
                              <span className="text-[#A1A1AA]">Type:</span>{' '}
                              <span className="font-semibold text-white">Daily Auto</span>
                            </div>
                            <div>
                              <span className="text-[#A1A1AA]">Riders:</span>{' '}
                              <span className="font-bold text-white">{ride.passengers}</span>
                            </div>
                            <div>
                              <span className="text-[#A1A1AA]">Fare:</span>{' '}
                              <span className="font-black text-[#C6FF3D] text-sm">₹{ride.estimated_fare}</span>
                            </div>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="pt-2 flex items-center justify-between gap-2 border-t border-[#303034]">
                          {isEligibleForCancel ? (
                            <button
                              onClick={() => setSelectedBookingToCancel(ride)}
                              className="px-3 py-1.5 text-rose-400 hover:bg-rose-950/40 text-xs font-semibold rounded-lg transition-colors min-h-[40px] flex items-center cursor-pointer"
                            >
                              Cancel Ride
                            </button>
                          ) : (
                            <div />
                          )}

                          <button
                            onClick={() => navigate(`/booking/${ride.id}`)}
                            className="px-4 py-2 bg-[#C6FF3D] hover:bg-[#B5F028] text-[#0B0B0D] font-black text-xs rounded-xl shadow-glow-lime transition-transform active:scale-95 flex items-center gap-1.5 min-h-[40px] cursor-pointer"
                          >
                            <span>View Details</span>
                            <ArrowRight className="w-3.5 h-3.5 text-[#0B0B0D]" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* ============================================================== */}
          {/* PANEL B: OUTSTATION TRIPS ONLY                                */}
          {/* ============================================================== */}
          {mainTab === 'outstation' && (
            <div className="space-y-4">
              {filteredTrips.length === 0 ? (
                <div className="bg-[#171719] rounded-3xl p-8 sm:p-12 text-center border border-[#303034] shadow-card space-y-3">
                  <div className="text-4xl">🚗</div>
                  <h3 className="text-base font-bold text-white">No outstation trips found</h3>
                  <p className="text-xs text-[#A1A1AA] max-w-sm mx-auto">
                    {searchQuery ? 'No trips match your search query.' : 'You have not submitted any outstation trip requests.'}
                  </p>
                  <button
                    onClick={() => navigate('/dashboard')}
                    className="mt-2 px-5 py-2.5 bg-[#C6FF3D] hover:bg-[#B5F028] text-[#0B0B0D] font-black text-xs rounded-xl shadow-glow-lime cursor-pointer"
                  >
                    Plan a Trip on Dashboard
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredTrips.map((trip) => {
                    const statusInfo = TRIP_STATUS_LABELS[trip.status] || TRIP_STATUS_LABELS.NEW;
                    return (
                      <div
                        key={trip.id}
                        className="bg-[#171719] rounded-3xl p-5 sm:p-6 shadow-card border border-[#303034] hover:border-[#C6FF3D]/50 transition-all flex flex-col justify-between gap-4"
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between pb-3 border-b border-[#303034] gap-2">
                            <div className="flex items-center gap-2">
                              <span className="font-mono font-black text-xs sm:text-sm text-white">
                                {trip.booking_reference}
                              </span>
                              <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#202023] border border-[#303034] text-[10px] font-bold text-sky-400">
                                🚗 Outstation
                              </span>
                            </div>
                            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${statusInfo.color}`}>
                              {statusInfo.label}
                            </span>
                          </div>

                          <div>
                            <h4 className="text-base font-bold text-white">{trip.trip_place}</h4>
                            {Array.isArray(trip.trip_destinations) && trip.trip_destinations.length > 1 && (
                              <div className="mt-1.5 flex flex-wrap gap-1">
                                {trip.trip_destinations.map((dest, idx) => (
                                  <span
                                    key={`${trip.id}-dest-${idx}`}
                                    className="inline-flex items-center px-2 py-0.5 rounded-lg bg-[#202023] border border-[#303034] text-[10px] font-semibold text-[#C6FF3D]"
                                  >
                                    Stop {idx + 1}: {dest.name}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>

                          <div className="grid grid-cols-2 gap-2 text-xs bg-[#202023] p-3 rounded-2xl border border-[#303034] text-[#A1A1AA]">
                            <div>Travel Date: <strong className="text-white">{trip.trip_date}</strong></div>
                            <div>Pickup: <strong className="text-white">{trip.pickup_time}</strong></div>
                            <div>Duration: <strong className="text-white">{trip.days} Days</strong></div>
                            <div>Riders: <strong className="text-white">{trip.members}</strong></div>
                          </div>

                          {/* Quoted Price and Payment info */}
                          <div className="pt-2 border-t border-[#303034] space-y-2">
                            {trip.quoted_price ? (
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                <div>
                                  <span className="text-[10px] text-[#A1A1AA]">Fixed Quote: </span>
                                  <span className="text-base font-black text-[#C6FF3D]">₹{trip.quoted_price}</span>
                                </div>

                                {trip.status === 'CONFIRMED' && !trip.customer_confirmed && (
                                  <button
                                    type="button"
                                    onClick={() => handleTripConfirm(trip.id)}
                                    disabled={tripConfirmingId === trip.id}
                                    className="px-4 py-1.5 bg-[#C6FF3D] hover:bg-[#B5F028] text-[#0B0B0D] font-black text-xs rounded-xl flex items-center gap-1.5 transition-all cursor-pointer shadow-glow-lime-sm"
                                  >
                                    {tripConfirmingId === trip.id ? (
                                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                    ) : (
                                      <CheckCircle2 className="w-3.5 h-3.5" />
                                    )}
                                    <span>Accept Quote & Confirm</span>
                                  </button>
                                )}

                                {trip.customer_confirmed && (
                                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#C6FF3D]/10 border border-[#C6FF3D]/30 text-[10px] font-bold text-[#C6FF3D]">
                                    <CheckCircle2 className="w-3 h-3" />
                                    <span>Quote Accepted</span>
                                  </span>
                                )}
                              </div>
                            ) : (
                              <p className="text-xs text-[#A1A1AA] italic">
                                Quoted price will be provided after owner contacts you.
                              </p>
                            )}

                            {trip.payment_status === 'PAID' ? (
                              <div className="p-2.5 bg-emerald-950/30 rounded-xl border border-emerald-800/40 text-xs text-emerald-300 flex items-center gap-2">
                                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                                <span>
                                  Payment confirmed as <strong>PAID</strong>
                                  {trip.payment_confirmed_at
                                    ? ` on ${new Date(trip.payment_confirmed_at).toLocaleDateString('en-IN')}`
                                    : ''}
                                </span>
                              </div>
                            ) : (
                              trip.quoted_price && (
                                <p className="text-[11px] text-[#A1A1AA] bg-[#202023] p-2.5 rounded-xl border border-[#303034]">
                                  Direct payment to owner (UPI/Bank). Owner will mark as Paid upon receiving payment.
                                </p>
                              )
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* ============================================================== */}
          {/* PANEL C: ALL RIDES (COMBINED TIMELINE)                        */}
          {/* ============================================================== */}
          {mainTab === 'all' && (
            <div className="space-y-4">
              {/* All Rides Subfilter */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setAllRidesSubfilter('all')}
                  className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                    allRidesSubfilter === 'all'
                      ? 'bg-[#C6FF3D] text-[#0B0B0D] font-black'
                      : 'bg-[#171719] text-[#A1A1AA] hover:text-white border border-[#303034]'
                  }`}
                >
                  All ({bookings.length + trips.length})
                </button>
                <button
                  type="button"
                  onClick={() => setAllRidesSubfilter('daily')}
                  className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                    allRidesSubfilter === 'daily'
                      ? 'bg-[#C6FF3D] text-[#0B0B0D] font-black'
                      : 'bg-[#171719] text-[#A1A1AA] hover:text-white border border-[#303034]'
                  }`}
                >
                  Daily Rides ({bookings.length})
                </button>
                <button
                  type="button"
                  onClick={() => setAllRidesSubfilter('outstation')}
                  className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                    allRidesSubfilter === 'outstation'
                      ? 'bg-[#C6FF3D] text-[#0B0B0D] font-black'
                      : 'bg-[#171719] text-[#A1A1AA] hover:text-white border border-[#303034]'
                  }`}
                >
                  Outstation Trips ({trips.length})
                </button>
              </div>

              {combinedAllRides.length === 0 ? (
                <div className="bg-[#171719] rounded-3xl p-8 sm:p-12 text-center border border-[#303034] shadow-card space-y-3">
                  <div className="text-4xl">📋</div>
                  <h3 className="text-base font-bold text-white">No rides found</h3>
                  <p className="text-xs text-[#A1A1AA] max-w-sm mx-auto">
                    {searchQuery ? 'No rides or trips match your search query.' : 'You have not taken or scheduled any rides yet.'}
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {combinedAllRides.map((entry) => {
                    if (entry.kind === 'daily') {
                      const ride = entry.item;
                      return (
                        <div
                          key={`timeline-daily-${ride.id}`}
                          className="bg-[#171719] rounded-2xl p-4 sm:p-5 border border-[#303034] hover:border-[#C6FF3D]/40 transition-colors space-y-3"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className="px-2 py-0.5 rounded-full bg-[#202023] border border-[#303034] text-[10px] font-bold text-[#C6FF3D]">
                                🛺 Daily Ride
                              </span>
                              <span className="font-mono text-xs font-bold text-white">{ride.booking_reference}</span>
                              <span className="text-[11px] text-[#A1A1AA]">
                                • {new Date(ride.pickup_datetime).toLocaleDateString()}
                              </span>
                            </div>
                            <StatusBadge status={ride.status} size="sm" />
                          </div>

                          <div className="text-xs text-white">
                            <span className="text-[#A1A1AA]">Route: </span>
                            {ride.pickup_address} → {ride.destination_address}
                          </div>

                          <div className="flex items-center justify-between pt-2 border-t border-[#303034] text-xs">
                            <div className="text-[11px] text-[#A1A1AA]">
                              Fare: <span className="font-black text-[#C6FF3D]">₹{ride.estimated_fare}</span> • Payment:{' '}
                              <strong className="text-white">{ride.payment_status || 'PENDING'}</strong>
                            </div>
                            <button
                              type="button"
                              onClick={() => navigate(`/booking/${ride.id}`)}
                              className="px-3.5 py-1.5 bg-[#C6FF3D] hover:bg-[#B5F028] text-[#0B0B0D] font-black text-xs rounded-xl flex items-center gap-1 cursor-pointer"
                            >
                              <span>Details</span>
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      );
                    } else {
                      const trip = entry.item;
                      const statusInfo = TRIP_STATUS_LABELS[trip.status] || TRIP_STATUS_LABELS.NEW;
                      return (
                        <div
                          key={`timeline-trip-${trip.id}`}
                          className="bg-[#171719] rounded-2xl p-4 sm:p-5 border border-[#303034] hover:border-[#C6FF3D]/40 transition-colors space-y-3"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className="px-2 py-0.5 rounded-full bg-[#202023] border border-[#303034] text-[10px] font-bold text-sky-400">
                                🚗 Outstation Trip
                              </span>
                              <span className="font-mono text-xs font-bold text-white">{trip.booking_reference}</span>
                              <span className="text-[11px] text-[#A1A1AA]">
                                • Travel Date: {trip.trip_date}
                              </span>
                            </div>
                            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${statusInfo.color}`}>
                              {statusInfo.label}
                            </span>
                          </div>

                          <div className="text-xs text-white">
                            <span className="text-[#A1A1AA]">Destination: </span>
                            {trip.trip_place} ({trip.days} Days • {trip.members} Riders)
                          </div>

                          <div className="flex items-center justify-between pt-2 border-t border-[#303034] text-xs">
                            <div className="text-[11px] text-[#A1A1AA]">
                              Quote:{' '}
                              <span className="font-black text-[#C6FF3D]">
                                {trip.quoted_price ? `₹${trip.quoted_price}` : 'Pending Quote'}
                              </span>{' '}
                              • Payment:{' '}
                              <span className={`font-semibold ${trip.payment_status === 'PAID' ? 'text-[#C6FF3D]' : 'text-amber-400'}`}>
                                {trip.payment_status === 'PAID' ? 'PAID' : 'PENDING'}
                              </span>
                            </div>

                            {trip.status === 'CONFIRMED' && !trip.customer_confirmed ? (
                              <button
                                type="button"
                                onClick={() => handleTripConfirm(trip.id)}
                                disabled={tripConfirmingId === trip.id}
                                className="px-3.5 py-1.5 bg-[#C6FF3D] hover:bg-[#B5F028] text-[#0B0B0D] font-black text-xs rounded-xl flex items-center gap-1 cursor-pointer"
                              >
                                {tripConfirmingId === trip.id ? 'Confirming...' : 'Accept Quote'}
                              </button>
                            ) : (
                              trip.customer_confirmed && (
                                <span className="text-[10px] font-bold text-[#C6FF3D]">
                                  ✓ Confirmed
                                </span>
                              )
                            )}
                          </div>
                        </div>
                      );
                    }
                  })}
                </div>
              )}
            </div>
          )}
        </>
      )}

      {/* Cancel Confirmation Modal */}
      <Modal
        isOpen={!!selectedBookingToCancel}
        onClose={() => setSelectedBookingToCancel(null)}
        onConfirm={handleConfirmCancel}
        title="Cancel Auto Booking"
        message={`Are you sure you want to cancel booking ${selectedBookingToCancel?.booking_reference}? This action cannot be undone.`}
        confirmText="Confirm Cancellation"
        cancelText="No, Keep Booking"
        confirmVariant="danger"
        isLoading={isCancelling}
      />
    </div>
  );
};
