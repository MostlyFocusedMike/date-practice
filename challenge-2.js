// ============================================
// SAMPLE DATA
// ============================================

const existingAppointments = [
  {
    id: "APT-001",
    stylistName: "Sarah Chen",
    clientName: "John Doe",
    service: "Haircut",
    startTime: "2024-12-18T10:00:00",
    durationMinutes: 45,
    price: 65.00
  },
  {
    id: "APT-002",
    stylistName: "Sarah Chen",
    clientName: "Mike Johnson",
    service: "Beard Trim",
    startTime: "2024-12-18T11:00:00",
    durationMinutes: 30,
    price: 35.00
  },
  {
    id: "APT-003",
    stylistName: "Maria Garcia",
    clientName: "Emily White",
    service: "Color Treatment",
    startTime: "2024-12-18T09:00:00",
    durationMinutes: 120,
    price: 180.00
  },
  {
    id: "APT-004",
    stylistName: "Sarah Chen",
    clientName: "Tom Brown",
    service: "Haircut",
    startTime: "2024-12-19T14:00:00",
    durationMinutes: 45,
    price: 65.00
  },
  {
    id: "APT-005",
    stylistName: "Maria Garcia",
    clientName: "Lisa Davis",
    service: "Blowout",
    startTime: "2024-12-19T13:00:00",
    durationMinutes: 60,
    price: 55.00
  }
];

const newRequests = [
  {
    requestId: "REQ-001",
    stylistName: "Sarah Chen",
    clientName: "Jane Smith",
    service: "Color Treatment",
    startTime: "2024-12-18T10:30:00", // CONFLICTS with APT-001
    durationMinutes: 120,
    price: 180.00
  },
  {
    requestId: "REQ-002",
    stylistName: "Sarah Chen",
    clientName: "Bob Wilson",
    service: "Haircut",
    startTime: "2024-12-18T11:30:00", // Should work (back-to-back with APT-002)
    durationMinutes: 45,
    price: 65.00
  },
  {
    requestId: "REQ-003",
    stylistName: "Maria Garcia",
    clientName: "Alex Turner",
    service: "Haircut",
    startTime: "2024-12-18T18:00:00", // Outside working hours
    durationMinutes: 45,
    price: 65.00
  },
  {
    requestId: "REQ-004",
    stylistName: "Sarah Chen",
    clientName: "Chris Lee",
    service: "Beard Trim",
    startTime: "2024-12-20T10:00:00", // Should work
    durationMinutes: 30,
    price: 35.00
  },
  {
    requestId: "REQ-005",
    stylistName: "Maria Garcia",
    clientName: "Diana Prince",
    service: "Blowout",
    startTime: "2024-12-19T15:00:00", // Should work
    durationMinutes: 60,
    price: 55.00
  }
];

const stylistSchedules = [
  {
    stylistName: "Sarah Chen",
    workDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    startTime: "09:00",
    endTime: "17:00"
  },
  {
    stylistName: "Maria Garcia",
    workDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    startTime: "09:00",
    endTime: "17:00"
  }
];

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Parse ISO datetime string to Date object
 */
function parseDateTime(dateTimeString) {
  return new Date(dateTimeString);
}

/**
 * Add minutes to a Date object and return new Date
 */
function addMinutes(date, minutes) {
  return new Date(date.getTime() + minutes * 60000).getTime;
}

/**
 * Get day of week name from Date object
 */
function getDayName(date) {
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  return days[date.getDay()];
}

/**
 * Get time in HH:MM format from Date object
 */
function getTimeString(date) {
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  return `${hours}:${minutes}`;
}

/**
 * Check if two time ranges overlap
 * Range 1: [start1, end1)
 * Range 2: [start2, end2)
 * They overlap if: start1 < end2 AND start2 < end1
 */
function hasTimeConflict(start1, end1, start2, end2) {
  return start1 < end2 && start2 < end1;
}

/**
 * Calculate hours between two times (as a decimal)
 */
function getHoursDifference(startTime, endTime) {
  const diffMs = endTime - startTime;
  return diffMs / (1000 * 60 * 60);
}

// ============================================
// MAIN LOGIC FUNCTIONS
// ============================================

/**
 * Check if an appointment falls within stylist's working hours
 */
function isWithinWorkingHours(appointment, schedule) {
  const startDate = parseDateTime(appointment.startTime);
  const endDate = addMinutes(startDate, appointment.durationMinutes);

  const dayName = getDayName(startDate);

  // Check if stylist works on this day
  if (!schedule.workDays.includes(dayName)) {
    return { valid: false, reason: "Stylist doesn't work on this day" };
  }

  // Parse working hours for this date
  const [workStartHour, workStartMin] = schedule.startTime.split(':').map(Number);
  const [workEndHour, workEndMin] = schedule.endTime.split(':').map(Number);

  const workStart = new Date(startDate);
  workStart.setHours(workStartHour, workStartMin, 0, 0);

  const workEnd = new Date(startDate);
  workEnd.setHours(workEndHour, workEndMin, 0, 0);

  // Check if appointment fits within working hours
  if (startDate < workStart || endDate > workEnd) {
    return { valid: false, reason: "Outside working hours" };
  }

  return { valid: true };
}

/**
 * Find conflicts between a new request and existing appointments
 */
function findConflicts(request, existingAppts) {
  const requestStart = parseDateTime(request.startTime);
  const requestEnd = addMinutes(requestStart, request.durationMinutes);

  for (const appt of existingAppts) {
    // Only check appointments for the same stylist
    if (appt.stylistName !== request.stylistName) {
      continue;
    }

    const apptStart = parseDateTime(appt.startTime);
    const apptEnd = addMinutes(apptStart, appt.durationMinutes);

    if (hasTimeConflict(requestStart, requestEnd, apptStart, apptEnd)) {
      return { conflict: true, conflictsWith: appt.id };
    }
  }

  return { conflict: false };
}

/**
 * Process all appointment requests
 */
function processAppointments(existingAppts, requests, schedules) {
  const confirmed = [];
  const rejected = [];

  // Create a map of schedules by stylist name for quick lookup
  const scheduleMap = {};
  schedules.forEach(s => {
    scheduleMap[s.stylistName] = s;
  });

  // Track all appointments (existing + confirmed new ones) to check conflicts
  const allAppointments = [...existingAppts];

  for (const request of requests) {
    const schedule = scheduleMap[request.stylistName];

    if (!schedule) {
      rejected.push({
        requestId: request.requestId,
        reason: "Stylist not found"
      });
      continue;
    }

    // Check working hours
    const hoursCheck = isWithinWorkingHours(request, schedule);
    if (!hoursCheck.valid) {
      rejected.push({
        requestId: request.requestId,
        reason: hoursCheck.reason
      });
      continue;
    }

    // Check for conflicts
    const conflictCheck = findConflicts(request, allAppointments);
    if (conflictCheck.conflict) {
      rejected.push({
        requestId: request.requestId,
        reason: `Time conflict with ${conflictCheck.conflictsWith}`
      });
      continue;
    }

    // If we get here, the appointment is valid!
    confirmed.push(request.requestId);

    // Add to allAppointments so future requests check against it
    allAppointments.push({
      id: request.requestId,
      ...request
    });
  }

  return { confirmed, rejected, allAppointments };
}

/**
 * Calculate stylist utilization
 * Utilization = (booked hours / available hours) × 100
 */
function calculateUtilization(allAppointments, schedules, dateRange) {
  const utilization = {};

  for (const schedule of schedules) {
    const stylistName = schedule.stylistName;

    // Calculate available hours
    const [startHour, startMin] = schedule.startTime.split(':').map(Number);
    const [endHour, endMin] = schedule.endTime.split(':').map(Number);

    const hoursPerDay = (endHour + endMin / 60) - (startHour + startMin / 60);
    const workDaysCount = schedule.workDays.length;
    const weeksInRange = 1; // Simplified - could calculate from date range
    const availableHours = hoursPerDay * workDaysCount * weeksInRange;

    // Calculate booked hours
    let bookedMinutes = 0;
    for (const appt of allAppointments) {
      if (appt.stylistName === stylistName) {
        bookedMinutes += appt.durationMinutes;
      }
    }
    const bookedHours = bookedMinutes / 60;

    const utilizationRate = (bookedHours / availableHours) * 100;

    utilization[stylistName] = {
      bookedHours: Math.round(bookedHours * 100) / 100,
      availableHours,
      utilizationRate: Math.round(utilizationRate * 100) / 100
    };
  }

  return utilization;
}