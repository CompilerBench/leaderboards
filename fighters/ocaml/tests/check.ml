let hex = Alcotest.testable (fun out -> Format.fprintf out "0x%08x") Int.equal

let answers run known =
  let check (seed, want) = Alcotest.check hex (Printf.sprintf "seed %d" seed) want (run seed) in
  [ Alcotest.test_case "gives the known answers" `Quick (fun () -> List.iter check known) ]
