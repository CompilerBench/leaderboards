open Kit
open Yojson.Safe

let person dice id : t =
  let name = word dice in
  let score = roll dice lsr 12 in
  let good = roll dice lsr 31 = 1 in
  let tags = List.init (roll dice lsr 30) (fun _ -> `String (word dice)) in
  `Assoc [ ("id", `Int id); ("name", `String name); ("score", `Int score); ("good", `Bool good); ("tags", `List tags) ]

let run seed n =
  let text = to_string (`List (List.init n (person (ref seed)))) in
  let add total person =
    let open Util in
    let get key = member key person in
    let total = fold total (to_int (get "id") + String.length (to_string (get "name")) + List.length (to_list (get "tags"))) in
    if to_bool (get "good") then (total + to_int (get "score")) land mask else total
  in
  List.fold_left add 0 (Util.to_list (from_string text))
