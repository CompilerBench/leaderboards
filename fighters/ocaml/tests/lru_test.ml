let cases =
  Check.answers
    (fun seed -> Jobs.Lru.run seed 10 200)
    [ (1, 0xf352ff62); (9, 0x8b90ff8e); (2026, 0x72c6d165) ]
