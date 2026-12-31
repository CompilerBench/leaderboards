let cases =
  Check.answers
    (fun seed -> Jobs.Markdown.run seed 40)
    [ (1, 0xadd0e289); (9, 0xcea4829b); (2026, 0x2030048c) ]
