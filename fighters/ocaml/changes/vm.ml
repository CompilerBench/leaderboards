open Kit

let program =
  "get 0 push 1664525 mul push 1013904223 add set 0 \
   get 0 push 13 shr push 255 and set 2 \
   get 2 load get 0 xor push 5 rot get 2 store \
   get 1 get 2 load add set 1 \
   get 3 push 4294967295 add set 3 \
   get 3 jump 0 halt"

type op = Push of int | Get of int | Set of int | Jump of int | Load | Store | Add | Mul | Xor | And | Shr | Rot | Halt

let plain =
  [
    ("load", Load);
    ("store", Store);
    ("add", Add);
    ("mul", Mul);
    ("xor", Xor);
    ("and", And);
    ("shr", Shr);
    ("rot", Rot);
    ("halt", Halt);
  ]

let rec assemble = function
  | [] -> []
  | "push" :: n :: rest -> Push (int_of_string n) :: assemble rest
  | "get" :: n :: rest -> Get (int_of_string n) :: assemble rest
  | "set" :: n :: rest -> Set (int_of_string n) :: assemble rest
  | "jump" :: n :: rest -> Jump (int_of_string n) :: assemble rest
  | word :: rest -> List.assoc word plain :: assemble rest

let execute code slots =
  let memory = Array.make 256 0 in
  let rec run at stack =
    let next = run (at + 1) in
    match (code.(at), stack) with
    | Push n, rest -> next (n :: rest)
    | Get slot, rest -> next (slots.(slot) :: rest)
    | Set slot, a :: rest ->
        slots.(slot) <- a;
        next rest
    | Load, a :: rest -> next (memory.(a) :: rest)
    | Store, b :: a :: rest ->
        memory.(b) <- a;
        next rest
    | Add, b :: a :: rest -> next (((a + b) land mask) :: rest)
    | Mul, b :: a :: rest -> next ((a * b land mask) :: rest)
    | Xor, b :: a :: rest -> next ((a lxor b) :: rest)
    | And, b :: a :: rest -> next ((a land b) :: rest)
    | Shr, b :: a :: rest -> next ((a lsr b) :: rest)
    | Rot, b :: a :: rest -> next ((((a lsl b) lor (a lsr (32 - b))) land mask) :: rest)
    | Jump target, a :: rest -> if a <> 0 then run target rest else next rest
    | Halt, _ -> slots.(1)
    | _ -> failwith "the stack is empty"
  in
  run 0 []

let run seed loops =
  let code = String.split_on_char ' ' program |> assemble |> Array.of_list in
  execute code [| seed; 0; 0; loops |]
