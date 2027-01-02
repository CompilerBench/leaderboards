let cases =
  Check.answers
    (fun seed -> Jobs.Matrix.run seed 8)
    [ (1, 0x1937b450); (9, 0x3716b440); (2026, 0x26c7cb53) ]
