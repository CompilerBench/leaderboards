open Kit

let run seed n =
  let top = n + (seed mod 1000) in
  let crossed = Bytes.make (top + 1) ' ' in
  let rec cross k step =
    if k <= top then (
      Bytes.set crossed k 'x';
      cross (k + step) step)
  in
  let total = ref 0 in
  for i = 2 to top do
    if Bytes.get crossed i = ' ' then (
      total := fold !total "i";
      cross (i * i) i)
  done;
  !total
