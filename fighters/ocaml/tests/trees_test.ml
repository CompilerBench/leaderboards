let cases =
  Check.answers
    (fun seed -> Jobs.Trees.run seed 4 2)
    [ (1, 0x1675ebf7); (9, 0x176ad8af); (2026, 0xa72148fc) ]
