let cases =
  Check.answers
    (fun seed -> Jobs.Route.run seed 50)
    [ (1, 0x0121baa8); (9, 0x40d3c8e8); (2026, 0x5f766293) ]
