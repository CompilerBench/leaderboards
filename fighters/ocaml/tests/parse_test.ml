let cases =
  Check.answers
    (fun seed -> Jobs.Parse.run seed 50 2)
    [ (1, 0x918887bd); (9, 0x2f8d9551); (2026, 0x8cbe556f) ]
