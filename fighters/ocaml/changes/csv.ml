open Kit
open Root.Csv

let cities = [ "cairo"; "lima"; "oslo"; "tokyo" ]

let table dice n =
  let row _ =
    let city = List.nth cities (roll dice lsr 30) in
    let quoted = roll dice lsr 31 = 1 in
    let note = word dice in
    let note = if quoted then Printf.sprintf {|%s, "%s"|} note (word dice) else note in
    let amount = roll dice lsr 20 in
    [ city; note; (if roll dice lsr 29 = 0 then "n/a" else string_of_int amount) ]
  in
  let text = Buffer.create 1024 in
  let out = to_buffer text in
  output_all out ([ "city"; "note"; "amount" ] :: List.init n row);
  close_out out;
  Buffer.contents text

let run seed n =
  let rows = Rows.input_all (of_string ~has_header:true (table (ref seed) n)) in
  let amount row = int_of_string_opt (Row.find row "amount") in
  let value row = Option.fold (amount row) ~none:0 ~some:(( + ) (String.length (Row.find row "note"))) in
  let sum city = List.fold_left (fun sum row -> if Row.find row "city" = city then sum + value row else sum) 0 rows in
  let bad = List.concat (List.mapi (fun i row -> if amount row = None then [ i + 1 ] else []) rows) in
  List.fold_left fold 0 (List.map sum cities @ bad)
