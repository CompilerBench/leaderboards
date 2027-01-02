let cases =
  Check.answers
    (fun seed -> Jobs.Snapshots.run seed 50)
    [ (1, 0xe171b969); (9, 0x099ec980); (2026, 0x1c7081bd) ]
