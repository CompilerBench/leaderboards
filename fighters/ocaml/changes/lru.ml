open Kit

module Cache =
  Root.Lru.M.Make
    (Int)
    (struct
      type t = int * int

      let weight _ = 1
    end)

let run seed room steps =
  let dice = ref seed and cache = Cache.create room and total = ref 0 in
  for now = 1 to steps do
    let x = roll dice in
    let key = (x lsr 8) mod (room * 2) in
    let value =
      match Cache.find key cache with
      | Some (value, since) when now - since < room ->
          Cache.promote key cache;
          value
      | _ ->
          Cache.add key (x, now) cache;
          Cache.trim cache;
          1
    in
    total := fold !total value
  done;
  !total
