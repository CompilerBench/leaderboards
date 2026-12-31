open Kit

let product dice n =
  let value = ref Z.one in
  for _ = 1 to n do
    value := Z.mul !value (Z.of_int (roll dice lor 1))
  done;
  !value

let run seed n rounds =
  let dice = ref seed and total = ref 0 in
  for _ = 1 to rounds do
    let a = product dice n in
    let b = product dice n in
    total := fold !total (fnv Z.(to_string (a * succ b)))
  done;
  !total
