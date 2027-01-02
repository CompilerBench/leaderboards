let cases =
  Check.answers
    (fun seed -> Jobs.Life.run seed 16 4)
    [ (1, 0x63ecb126); (9, 0x0d6b5feb); (2026, 0xcf00c721) ]
