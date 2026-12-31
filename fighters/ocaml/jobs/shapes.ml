open Kit

type kind = Adder | Scaler | Turner | Counter
type shape = { kind : kind; mutable state : int }

let update shape state =
  shape.state <- state land mask;
  shape.state

let hit shape x =
  let state = shape.state in
  match shape.kind with
  | Adder -> update shape (state + x) lsr 3
  | Scaler -> update shape ((state lxor x) * 31) lsr 5
  | Turner -> update shape ((state lsl 5) lor (state lsr 27) + x)
  | Counter -> update shape (state + 1) * x land mask

let kinds = [| Adder; Scaler; Turner; Counter |]

let run seed steps =
  let dice = ref seed in
  let shape _ =
    let x = roll dice in
    { kind = kinds.(x lsr 30); state = x }
  in
  let shapes = Array.init 1024 shape in
  let x = ref !dice in
  for _ = 1 to steps do
    x := next !x lxor hit shapes.((!x lsr 12) land 1023) !x
  done;
  Array.fold_left (fun x shape -> ((x * 33) + hit shape 1) land mask) !x shapes
