open Kit

let run seed steps =
  let x = ref seed in
  for i = 0 to steps - 1 do
    x := (!x lxor (!x lsr 13)) * 1597334677 land mask;
    x := ((!x lxor (!x lsr 15)) + (i lxor 2654435761)) land mask
  done;
  !x
