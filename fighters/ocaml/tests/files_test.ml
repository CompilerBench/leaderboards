let cases =
  Check.answers
    (fun seed -> Jobs.Files.run seed 20)
    [ (1, 0x8540c784); (9, 0x49280aa7); (2026, 0xf8275eee) ]
