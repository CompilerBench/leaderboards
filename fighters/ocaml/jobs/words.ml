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
  Table.fold (fun word count total -> total + (fnv word * !count * !count)) counts 0 land mask lxor Table.length counts
