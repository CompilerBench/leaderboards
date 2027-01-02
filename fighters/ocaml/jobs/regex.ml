open Kit

let address = Re.Perl.(compile_pat {|[a-z]+[0-9]+@[a-z]+\.(?:com|org|net)|})

let piece dice _ =
  let kind = roll dice lsr 30 in
  let name = word dice in
  let digits = if kind = 0 || kind = 2 then string_of_int ((roll dice lsr 20) land 255) else "" in
  let host =
    if kind = 3 then ""
    else
      let host = word dice in
      Printf.sprintf "@%s.%s" host (if kind = 2 then "xyz" else [| "com"; "org"; "net" |].(roll dice mod 3))
  in
  name ^ digits ^ host

let run seed n =
  let text = String.concat " " (List.init n (piece (ref seed))) in
  Seq.fold_left (fun total found -> fold total (Re.Group.stop found 0)) 0 (Re.Seq.all address text)
