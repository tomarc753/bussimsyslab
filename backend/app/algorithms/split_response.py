""""
def splitResponse(brknStps, buses, school):
    keep remaining stops
    start reroute at next stop
    for b in buses:
        route = b.getRoute()
        start = b.routeIndex()
        end = len(route) - 1
        bus's stops = route[start:end]

    choose 2 closest buses to any stranded stop
    counter1, counter2 = 0, 0
    assigned1, assigned2 = [], []
    for broken in brokenStops:
        find distances for both buses to broken stop
        take_bus1 = (counter1 < counter2) if counter1 != counter2 else (dist1 <= dist2)
        if take_bus1:
            assigned1.append(broken)
            counter1 += 1
        else:
            assigned2.append(broken)
            counter2 += 1

    combined1 = bus1's stops + assigned1
    combined2 = bus2's stops + assigned2

    reorder stops with TSP with fixed start and fixed school end

    return {bus1: combined1, bus2: combined2}
"""