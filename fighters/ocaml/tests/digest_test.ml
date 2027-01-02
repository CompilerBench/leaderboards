let cases =
  Check.answers
    (fun seed -> Jobs.Digest.run seed 100 3)
    [ (1, 0x096af1d8); (9, 0x26031f4c); (2026, 0xe3742221) ]
