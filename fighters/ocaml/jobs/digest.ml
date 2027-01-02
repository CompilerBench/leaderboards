open Kit

let sha256 data = Digestif.SHA256.(to_raw_string (digest_string data))

let run seed n rounds =
  let dice = ref seed in
  let data = ref (sha256 (String.init n (fun _ -> Char.chr (roll dice lsr 24)))) in
  for _ = 1 to rounds do
    data := sha256 !data
  done;
  Int32.to_int (String.get_int32_be !data 0) land mask
