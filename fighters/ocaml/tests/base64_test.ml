let cases =
  Check.answers
    (fun seed -> Jobs.Base64.run seed 100)
    [ (1, 0x591991d7); (9, 0xf282c169); (2026, 0x0cf7e580) ]
