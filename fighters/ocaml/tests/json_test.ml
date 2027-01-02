let cases =
  Check.answers
    (fun seed -> Jobs.Json.run seed 20)
    [ (1, 0xf791ede3); (9, 0x3b2fa895); (2026, 0x23ed4cba) ]
