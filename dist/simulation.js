// placeholder file

class Stop { /* lat/lon, students, time, etc. */ }
// getLatitude(), getLongitude()
// getDistance(otherStopOrPoint) -> number (straight-line distance; model uses this for costs)
// getStudents() / setStudents(n)
// getTime() -> "HH:mm:ss" or parseable time string (used by reserve/even-cost logic)
// setFillColor(...), setLineColor(...) [visuals; optional in sim]


class School { /* name, start time, location */ }
// getStart() -> "HH:mm:ss" or parseable time string


class Bus {
  constructor({ id, maxCapacity, map }) 
    {
    // Identity / state
    busID = id;
    max = maxCapacity || 50;         // default capacity
    busstudents = 0;               // onboard count
    stopsleft = [];                 // ArrayList<Stop> route including final school stop
    routeIndex = 0;             // index of current/next target stop
    isCrashed = false;
    isLate = false;
    delayMinutes = 0.0;

    // Movement/visual tracking (AnyLogic GIS)
    busmap = map;                  // ShapeGISMap / map abstraction
    routeShape = null;          // current drawn route segment
    travelled = 0.0;            // distance accumulator (miles in model)

    // Scheduling/event hook (AnyLogic: pickUpEvent restarts on arrival)
    pickUpEvent = null;         // e.g. timeout handle/timer
  }

  addStop(stop) 
  {
    if (!stopsleft)
    {
      stopsleft = [];
    }
    stopsleft.push(stop);
  }

  getRoute() 
  {
    return stopsleft;
  }

  setID(ident) 
  {
    busID = ident;
  }

  // Core behavior

  // On arrival at current stop: pick up, mark stop, schedule dwell, then continue.
  onArrivalAtStop() 
  {
    if (routeIndex >= 0 && routeIndex < stops.length) 
    {
      const busstop = stops[routeIndex];
      const picked = pickUp(busstop);

      // Visual/state updates in model:
      // busstop.setFillColor(green); busstop.setLineColor(black);
      if (busstop.setFillColor) 
      {
        busstop.setFillColor("green");
      }
      if (busstop.setLineColor){
        busstop.setLineColor("black");
      }

      // Dwell time: 5 + 3*studentsPicked seconds, then goToNextStop()
      schedulePickupDwell(5 + 3 * picked);
    }
  }

  schedulePickupDwell(seconds) 
  {
    // restart pickUpEvent timeout
    // clearTimeout(pickUpEvent); pickUpEvent = setTimeout(() => goToNextStop(), seconds*1000);
    // In AnyLogic: pickUpEvent.restart(5 + 3*tmp, SECOND);
  }
  goToNextStop()
  {
    routeIndex++;
  }
}