let cases =
  Check.answers
    (fun seed -> Jobs.Shapes.run seed 2000)
    [ (1, 0xe1c9c808); (9, 0xf7de4a34); (2026, 0x76c67dff) ]
