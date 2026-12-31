let cases =
  Check.answers
    (fun seed -> Jobs.Sort.run seed 100)
    [ (1, 0x4469fb69); (9, 0xf1ab87d8); (2026, 0xd0eca2f6) ]
