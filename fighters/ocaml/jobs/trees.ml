open Kit

type tree = Leaf of int | Node of tree * int * tree

let rec grow depth x =
  if depth = 0 then Leaf x
  else
    let y = next x in
    Node (grow (depth - 1) y, x, grow (depth - 1) ((y + 1) land mask))

let rec sum = function
  | Leaf x -> x
  | Node (left, x, right) -> ((sum left * 31 land mask lxor sum right) + x) land mask

let run seed depth rounds =
  let kept = grow depth seed and total = ref 0 in
  for r = 0 to rounds - 1 do
    total := ((!total * 33) + sum (grow depth ((seed + r) land mask))) land mask
  done;
  !total lxor sum kept
