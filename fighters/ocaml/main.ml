open Jobs

let two run = function [ seed; a ] -> run seed a | _ -> failwith "two numbers, please"
let three run = function [ seed; a; b ] -> run seed a b | _ -> failwith "three numbers, please"

let jobs =
  [
    ("mix", two Mix.run);
    ("nbody", two Nbody.run);
    ("matrix", two Matrix.run);
    ("sieve", two Sieve.run);
    ("sort", two Sort.run);
    ("words", two Words.run);
    ("route", two Route.run);
    ("life", three Life.run);
    ("trees", three Trees.run);
    ("shapes", two Shapes.run);
    ("lru", three Lru.run);
    ("snapshots", two Snapshots.run);
    ("parse", three Parse.run);
    ("vm", two Vm.run);
    ("markdown", two Markdown.run);
    ("squeeze", two Squeeze.run);
    ("regex", two Regex.run);
    ("bigint", three Bigint.run);
    ("json", two Json.run);
    ("digest", three Digest.run);
    ("csv", two Csv.run);
    ("base64", two Base64.run);
    ("dates", two Dates.run);
    ("files", two Files.run);
  ]

let answer line =
  let words = String.split_on_char ' ' line in
  let run = List.assoc (List.hd words) jobs in
  Printf.printf "%08x\n%!" (run (List.map int_of_string (List.tl words)))

let () = In_channel.fold_lines (fun () line -> answer line) () stdin
