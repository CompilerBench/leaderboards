let cases =
  Check.answers
    (fun seed -> Jobs.Dates.run seed 20)
    [ (1, 0xcf77366d); (9, 0x10e41e19); (2026, 0x02a64521) ]
