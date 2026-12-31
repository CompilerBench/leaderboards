open Kit

type tree = Leaf of int | Fork of tree * tree

module Queue = Pqueue.MakeMin (struct
  type t = int * int * tree

  let compare (a, i, _) (b, j, _) = if a = b then Int.compare i j else Int.compare a b
end)

let plant data =
  let counts = Array.make 256 0 and queue = Queue.create () in
  String.iter (fun c -> counts.(Char.code c) <- counts.(Char.code c) + 1) data;
  Array.iteri (fun byte count -> if count > 0 then Queue.add queue (count, byte, Leaf byte)) counts;
  let rec join made =
    let a, _, left = Option.get (Queue.pop_min queue) in
    match Queue.pop_min queue with
    | None -> left
    | Some (b, _, right) ->
        Queue.add queue (a + b, made, Fork (left, right));
        join (made + 1)
  in
  join 256

let codes tree =
  let table = Array.make 256 (0, 0) in
  let rec fill bits size = function
    | Leaf byte -> table.(byte) <- (bits, size)
    | Fork (left, right) ->
        fill (bits lsl 1) (size + 1) left;
        fill ((bits lsl 1) lor 1) (size + 1) right
  in
  fill 0 0 tree;
  table

let pack data table =
  let out = Buffer.create 1024 and hold = ref 0 and held = ref 0 and total = ref 0 in
  String.iter
    (fun c ->
      let bits, size = table.(Char.code c) in
      hold := (!hold lsl size) lor bits;
      held := !held + size;
      total := !total + size;
      while !held >= 8 do
        held := !held - 8;
        Buffer.add_uint8 out (!hold lsr !held)
      done)
    data;
  if !held > 0 then Buffer.add_uint8 out (!hold lsl (8 - !held));
  (Buffer.contents out, !total)

let unpack packed total tree =
  let out = Buffer.create 1024 in
  let rec walk i = function
    | Leaf byte ->
        Buffer.add_uint8 out byte;
        walk i tree
    | Fork (left, right) ->
        if i < total then
          let bit = (Char.code packed.[i lsr 3] lsr (7 - (i land 7))) land 1 in
          walk (i + 1) (if bit = 0 then left else right)
  in
  walk 0 tree;
  Buffer.contents out

let run seed n =
  let dice = ref seed in
  let data = String.init n (fun _ -> Char.chr ((roll dice land roll dice) lsr 28)) in
  let tree = plant data in
  let packed, total = pack data (codes tree) in
  if unpack packed total tree = data then fnv packed lxor total else 0
