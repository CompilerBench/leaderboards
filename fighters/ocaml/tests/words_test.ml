let cases =
  Check.answers
    (fun seed -> Jobs.Words.run seed 100)
    [ (1, 0x2cf3dbba); (9, 0xb3284208); (2026, 0xd96834a6) ]
