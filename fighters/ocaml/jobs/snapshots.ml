open Kit

type tree = Leaf | Node of tree * int * tree

let rec insert tree key =
  match tree with
  | Leaf -> Node (Leaf, key, Leaf)
  | Node (left, k, right) when key < k -> Node (insert left key, k, right)
  | Node (left, k, right) when key > k -> Node (left, k, insert right key)
  | same -> same

let rec last_on_the_way tree key last =
  match tree with
  | Node (left, k, right) when last <> key -> last_on_the_way (if key < k then left else right) key k
  | _ -> last

let run seed n =
  let dice = ref seed and tree = ref Leaf and total = ref 0 in
  let versions =
    Array.init n (fun _ ->
        tree := insert !tree (roll dice lsr 12);
        !tree)
  in
  for _ = 1 to n do
    let tree = versions.(roll dice mod n) in
    total := fold !total (last_on_the_way tree (roll dice lsr 12) 0)
  done;
  !total
