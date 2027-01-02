open Kit

let run seed n =
  let dice = ref seed in
  let rec go n total =
    if n = 0 then total
    else
      let day = Ptime.v (roll dice mod 40000, 0L) in
      let y, m, d = Ptime.to_date day in
      let text = Printf.sprintf "%04d-%02d-%02d" y m d in
      if Scanf.sscanf text "%d-%d-%d" (fun y m d -> Ptime.of_date (y, m, d)) <> Some day then 0
      else
        let weekday = 1 + ((Ptime.weekday_num day + 6) mod 7) in
        go (n - 1) (fold total (fnv (Printf.sprintf "%s %d" text weekday)))
  in
  go n 0
