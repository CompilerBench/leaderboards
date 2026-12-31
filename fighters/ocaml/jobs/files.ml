open Kit

let run seed n =
  let dice = ref seed and path = "chore.txt" in
  Out_channel.with_open_text path (fun out ->
      for _ = 1 to n do
        Printf.fprintf out "%s\n" (word dice)
      done);
  let total = In_channel.with_open_text path (In_channel.fold_lines (fun total line -> fold total (fnv line)) 0) in
  Sys.remove path;
  total
