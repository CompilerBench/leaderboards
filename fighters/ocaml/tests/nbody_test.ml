let cases =
  Check.answers
    (fun seed -> Jobs.Nbody.run seed 10)
    [ (1, 0x00347cb1); (9, 0x0034cda5); (2026, 0x0037d10c) ]
