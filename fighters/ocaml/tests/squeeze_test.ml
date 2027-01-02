let cases =
  Check.answers
    (fun seed -> Jobs.Squeeze.run seed 200)
    [ (1, 0x49bb9b88); (9, 0x5bc7375a); (2026, 0x42df79ba) ]
