open Kit

module Cache =
  Root.Lru.M.Make
    (Int)
    (struct
      type t = int

      let weight _ = 1
    end)

let run seed room steps =
  let dice = ref seed and cache = Cache.create room and total = ref 0 in
  for _ = 1 to steps do
    let x = roll dice in
    let key = (x lsr 8) mod (room * 2) in
    let value =
      match Cache.find key cache with
      | Some value ->
          Cache.promote key cache;
          value
      | None ->
          Cache.add key x cache;
          Cache.trim cache;
          1
    in
    total := fold !total value
  done;
  !total
