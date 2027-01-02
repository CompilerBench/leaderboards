import .kit;

struct Road { to: u32, cost: u32 }
struct Stop { far: u32, at: u32 }

fn run(_: Job.route, dice: Dice&) -> u32 {
    let n = dice.n;
    var roads: Road[5][>..] = [];
    for i in n {
        var from: Road[5];
        for k in 4 { from[k] = Road { dice.roll() % n, 1 + (dice.roll() >> 24) }; }
        from[4] = Road { (i + 1) % n, 200 };
        roads.push(from);
    }
    var best: u32[>..] = [];
    best.resize(n, ~0);
    best[0] = 0;
    var queue: Stop[>..] = [Stop { 0, 0 }];
    while queue.len > 0 {
        let stop = heap_pop(queue) { a, b => a.far < b.far };
        if stop.far > best[stop.at] { continue; }
        for road in roads[stop.at] {
            let far = stop.far + road.cost;
            if far < best[road.to] {
                best[road.to] = far;
                heap_push(queue, Stop { far, road.to }) { a, b => a.far < b.far };
            }
        }
    }
    var total: u32 = 0;
    for far in best { total = total * 31 + far; }
    total
}
