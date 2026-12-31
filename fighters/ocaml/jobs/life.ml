open Kit

let step grid =
  let size = Array.length grid in
  let wrap i = if i < 0 then size - 1 else if i = size then 0 else i in
  Array.mapi
    (fun y row ->
      let above = grid.(wrap (y - 1)) and below = grid.(wrap (y + 1)) in
      Array.mapi
        (fun x cell ->
          let left = wrap (x - 1) and right = wrap (x + 1) in
          let beside line = line.(left) + line.(right) in
          match beside above + above.(x) + beside row + beside below + below.(x) with
          | 3 -> 1
          | 2 -> cell
          | _ -> 0)
        row)
    grid

let run seed size rounds =
  let dice = ref seed in
  let grid = ref (Array.init_matrix size size (fun _ _ -> if roll dice lsr 30 = 0 then 1 else 0)) in
  for _ = 1 to rounds do
    grid := step !grid
  done;
  Array.fold_left (Array.fold_left fold) 0 !grid
