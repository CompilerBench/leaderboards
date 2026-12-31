let cases =
  Check.answers
    (fun seed -> Jobs.Csv.run seed 20)
    [ (1, 0x1ab336bb); (9, 0x0bbafe57); (2026, 0x17b9509d) ]
