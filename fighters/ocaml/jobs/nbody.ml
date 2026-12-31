open Kit

type body = {
  mutable x : float;
  mutable y : float;
  mutable z : float;
  mutable vx : float;
  mutable vy : float;
  mutable vz : float;
  mass : float;
}

let sun = 4. *. Float.pi *. Float.pi

let planet dice i =
  let i = i + 1 in
  let far = float (3 * i) +. (float (roll dice lsr 24) /. 256.) in
  { x = far; y = 0.; z = far /. 16.; vx = 0.; vy = sqrt (sun /. far); vz = 0.; mass = sun /. float (1000 * i) }

let rec pairs = function
  | [] -> []
  | a :: rest -> List.map (fun b -> (a, b)) rest @ pairs rest

let pull (a, b) =
  let x = a.x -. b.x and y = a.y -. b.y and z = a.z -. b.z in
  let near = (x *. x) +. (y *. y) +. (z *. z) in
  let pull = 0.01 /. (near *. sqrt near) in
  let p = b.mass *. pull and q = a.mass *. pull in
  a.vx <- a.vx -. (x *. p);
  a.vy <- a.vy -. (y *. p);
  a.vz <- a.vz -. (z *. p);
  b.vx <- b.vx +. (x *. q);
  b.vy <- b.vy +. (y *. q);
  b.vz <- b.vz +. (z *. q)

let move b =
  b.x <- b.x +. (b.vx *. 0.01);
  b.y <- b.y +. (b.vy *. 0.01);
  b.z <- b.z +. (b.vz *. 0.01)

let run seed steps =
  let sun = { x = 0.; y = 0.; z = 0.; vx = 0.; vy = 0.; vz = 0.; mass = sun } in
  let bodies = sun :: List.init 4 (planet (ref seed)) in
  let pairs = pairs bodies in
  for _ = 1 to steps do
    List.iter pull pairs;
    List.iter move bodies
  done;
  let square x y z = (x *. x) +. (y *. y) +. (z *. z) in
  let moving = List.fold_left (fun e b -> e +. (b.mass *. square b.vx b.vy b.vz /. 2.)) 0. bodies in
  let energy =
    List.fold_left (fun e (a, b) -> e -. (a.mass *. b.mass /. sqrt (square (a.x -. b.x) (a.y -. b.y) (a.z -. b.z)))) moving pairs
  in
  int_of_float ((abs_float energy *. 1e7) +. 0.5) land mask
