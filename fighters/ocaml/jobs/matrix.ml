open Kit

let run seed n =
  let dice = ref seed in
  let random () = Array.init_matrix n n (fun _ _ -> float ((roll dice lsr 8) mod 1000)) in
  let a = random () in
  let b = random () in
  let turned = Array.init_matrix n n (fun i j -> b.(j).(i)) in
  let total = ref 0 in
  for i = 0 to n - 1 do
    for j = 0 to n - 1 do
      let row = a.(i) and column = turned.(j) and cell = ref 0. in
      for k = 0 to n - 1 do
        cell := !cell +. (row.(k) *. column.(k))
      done;
      total := fold !total (int_of_float !cell)
    done
  done;
  !total
