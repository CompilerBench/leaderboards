let cases =
  Check.answers
    (fun seed -> Jobs.Regex.run seed 50)
    [ (1, 0x87205c18); (9, 0x6b5d1a4e); (2026, 0x09eb6b7f) ]
