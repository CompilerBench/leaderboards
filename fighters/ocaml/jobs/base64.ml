open Kit

let run seed n =
  let dice = ref seed in
  let data = String.init n (fun _ -> Char.chr (roll dice lsr 24)) in
  let text = Root.Base64.encode_string data in
  if Root.Base64.decode_exn text = data then fnv text else 0
