let cases =
  Check.answers
    (fun seed -> Jobs.Vm.run seed 50)
    [ (1, 0xdda98940); (9, 0x7d1037e7); (2026, 0x65ab6881) ]
