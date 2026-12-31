let () =
  Alcotest.run "jobs"
    [
      ("mix", Mix_test.cases);
      ("nbody", Nbody_test.cases);
      ("matrix", Matrix_test.cases);
      ("sieve", Sieve_test.cases);
      ("sort", Sort_test.cases);
      ("words", Words_test.cases);
      ("route", Route_test.cases);
      ("life", Life_test.cases);
      ("trees", Trees_test.cases);
      ("shapes", Shapes_test.cases);
      ("lru", Lru_test.cases);
      ("snapshots", Snapshots_test.cases);
      ("parse", Parse_test.cases);
      ("vm", Vm_test.cases);
      ("markdown", Markdown_test.cases);
      ("squeeze", Squeeze_test.cases);
      ("regex", Regex_test.cases);
      ("bigint", Bigint_test.cases);
      ("json", Json_test.cases);
      ("digest", Digest_test.cases);
      ("csv", Csv_test.cases);
      ("base64", Base64_test.cases);
      ("dates", Dates_test.cases);
      ("files", Files_test.cases);
    ]
