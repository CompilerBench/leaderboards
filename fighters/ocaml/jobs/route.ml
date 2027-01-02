open Kit

module Queue = Pqueue.MakeMin (struct
  type t = int * int

  let compare (a, _) (b, _) = Int.compare a b
end)

let run seed n =
  let dice = ref seed in
  let road _ =
    let place = roll dice mod n in
    (place, 1 + (roll dice lsr 24))
  in
  let roads = Array.init n (fun i -> List.init 4 road @ [ ((i + 1) mod n, 200) ]) in
  let best = Array.make n max_int and queue = Queue.create () in
  let reach far place =
    if far < best.(place) then (
      best.(place) <- far;
      Queue.add queue (far, place))
  in
  let rec visit () =
    match Queue.pop_min queue with
    | None -> Array.fold_left fold 0 best
    | Some (far, at) ->
        if far = best.(at) then List.iter (fun (place, cost) -> reach (far + cost) place) roads.(at);
        visit ()
  in
  reach 0 0;
  visit ()
