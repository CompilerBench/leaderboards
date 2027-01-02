open Kit

type record = { key : int; id : int }

let run seed n =
  let dice = ref seed in
  let records = Array.init n (fun id -> { key = roll dice lsr 20; id }) in
  Array.stable_sort (fun a b -> if a.key = b.key then Int.compare b.id a.id else Int.compare a.key b.key) records;
  Array.fold_left (fun total r -> fold total (r.id lxor r.key)) 0 records
