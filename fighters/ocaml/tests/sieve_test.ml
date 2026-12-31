let cases =
  Check.answers
    (fun seed -> Jobs.Sieve.run seed 1000)
    [ (1, 0x0e64703d); (9, 0xbe299b54); (2026, 0x6be20e43) ]
