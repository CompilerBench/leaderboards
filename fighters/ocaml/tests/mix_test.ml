let cases =
  Check.answers
    (fun seed -> Jobs.Mix.run seed 50)
    [ (1, 0x18d7f22c); (9, 0xa3033a3c); (2026, 0x8ba33c0d) ]
