let mask = 0xFFFFFFFF
let next x = ((x * 1664525) + 1013904223) land mask

let roll dice =
  dice := next !dice;
  !dice

let word dice =
  String.init (3 + (roll dice lsr 30)) (fun _ -> Char.chr (97 + ((roll dice lsr 24) land 15)))

let fold total number = ((total * 31) + number) land mask
let fnv text = String.fold_left (fun h c -> (h lxor Char.code c) * 16777619 land mask) 2166136261 text
