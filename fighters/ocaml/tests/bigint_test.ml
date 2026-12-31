let cases =
  Check.answers
    (fun seed -> Jobs.Bigint.run seed 5 2)
    [ (1, 0xb8b10f3d); (9, 0x0821646c); (2026, 0x9079bbb2) ]
