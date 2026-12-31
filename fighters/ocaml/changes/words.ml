open Kit
module Table = Hashtbl.Make (String)

let run seed n =
  let dice = ref seed and counts = Table.create 1024 in
  for _ = 1 to n do
    let word = word dice in
    match Table.find_opt counts word with
    | Some count -> incr count
    | None -> Table.add counts word (ref 1)
  done;
  Table.to_seq counts |> List.of_seq
  |> List.sort (fun (a, m) (b, n) -> compare (!n, a) (!m, b))
  |> List.take 10
  |> List.fold_left (fun total (word, count) -> fold total (fnv word + !count)) 0
