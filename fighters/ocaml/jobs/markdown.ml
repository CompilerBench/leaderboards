open Kit

let phrase dice =
  let part _ =
    match roll dice lsr 28 with
    | 0 -> "**" ^ word dice ^ "**"
    | 1 -> "`" ^ word dice ^ "`"
    | 2 -> "<"
    | 3 -> "&"
    | _ -> word dice
  in
  String.concat " " (List.init (3 + (roll dice lsr 29)) part)

let block dice _ =
  match roll dice lsr 29 with
  | 0 ->
      let level = 1 + ((roll dice lsr 30) mod 3) in
      String.make level '#' ^ " " ^ phrase dice
  | 1 | 2 | 3 -> "- " ^ phrase dice
  | 4 -> ""
  | _ -> phrase dice

let inline text =
  let out = Buffer.create 256 in
  let rec go at bold code =
    if at < String.length text then
      match text.[at] with
      | '*' when at + 1 < String.length text && text.[at + 1] = '*' ->
          Buffer.add_string out (if bold then "</b>" else "<b>");
          go (at + 2) (not bold) code
      | c ->
          (match c with
          | '`' -> Buffer.add_string out (if code then "</code>" else "<code>")
          | '<' -> Buffer.add_string out "&lt;"
          | '&' -> Buffer.add_string out "&amp;"
          | c -> Buffer.add_char out c);
          go (at + 1) bold (code <> (c = '`'))
  in
  go 0 false false;
  Buffer.contents out

let render lines =
  let out = Buffer.create 65536 in
  let listed =
    List.fold_left
      (fun listed line ->
        let item = String.starts_with ~prefix:"- " line in
        if item <> listed then Buffer.add_string out (if item then "<ul>\n" else "</ul>\n");
        if item then Printf.bprintf out "<li>%s</li>\n" (inline (String.drop_first 2 line))
        else if String.starts_with ~prefix:"#" line then
          let level = String.index line ' ' in
          Printf.bprintf out "<h%d>%s</h%d>\n" level (inline (String.drop_first (level + 1) line)) level
        else if line <> "" then Printf.bprintf out "<p>%s</p>\n" (inline line);
        item)
      false lines
  in
  if listed then Buffer.add_string out "</ul>\n";
  Buffer.contents out

let run seed blocks =
  let text = String.concat "\n" (List.init blocks (block (ref seed))) in
  fnv (render (String.split_on_char '\n' text))
