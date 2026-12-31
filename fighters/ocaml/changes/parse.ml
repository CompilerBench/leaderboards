open Kit

let sheet seed terms =
  let dice = ref seed and depth = ref 0 and text = Buffer.create 1024 in
  let add = Buffer.add_string text in
  for i = 0 to terms - 1 do
    if i > 0 then add [| " + "; " - "; " * "; " / " |].((roll dice lsr 28) land 3);
    if roll dice lsr 30 = 0 && !depth < 8 then (
      add "(";
      incr depth);
    let value = roll dice in
    add (if value lsr 28 > 0 then string_of_int ((value lsr 8) land 65535) else "x");
    if roll dice lsr 30 = 0 && !depth > 0 then (
      add ")";
      decr depth)
  done;
  add (String.make !depth ')');
  Buffer.contents text

let evaluate text x =
  let at = ref 0 in
  let peek () = if !at < String.length text then text.[!at] else '.' in
  let rec look () =
    match peek () with
    | ' ' ->
        incr at;
        look ()
    | c -> c
  in
  let take value =
    incr at;
    value
  in
  let rec number value =
    match peek () with
    | '0' .. '9' as c -> number (take ((value * 10) + Char.code c - 48))
    | _ -> value
  in
  let rec factor () =
    match look () with
    | 'x' -> take x
    | '(' ->
        incr at;
        let value = expression () in
        ignore (look ());
        take value
    | _ -> number 0
  and term value =
    match look () with
    | '*' ->
        incr at;
        term (value * factor () land mask)
    | '/' ->
        incr at;
        term (value / factor ())
    | _ -> value
  and sum value =
    match look () with
    | '+' ->
        incr at;
        sum ((value + term (factor ())) land mask)
    | '-' ->
        incr at;
        sum ((value - term (factor ())) land mask)
    | _ -> value
  and expression () = sum (term (factor ())) in
  expression ()

let run seed terms rounds =
  let text = sheet seed terms and total = ref 0 in
  for r = 0 to rounds - 1 do
    total := ((!total * 33) + try evaluate text ((seed + r) land mask) with Division_by_zero -> 57005) land mask
  done;
  !total
