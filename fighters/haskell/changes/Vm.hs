module Vm (run) where

import Control.Monad.ST (runST)
import Data.Bits
import Data.Vector qualified as V
import Data.Vector.Unboxed.Mutable qualified as M
import Data.Word

program :: String
program = unlines
    [ "get 0 push 1664525 mul push 1013904223 add set 0"
    , "get 0 push 13 shr push 255 and set 2"
    , "get 2 load get 0 xor push 5 rot get 2 store"
    , "get 1 get 2 load add set 1"
    , "get 3 push 4294967295 add set 3"
    , "get 3 jump 0 halt"
    ]

data Op = Push Word32 | Get Int | Set Int | Load | Store | Jump Int | Halt
        | Binary (Word32 -> Word32 -> Word32)

assemble :: String -> V.Vector Op
assemble = V.fromList . parse . words
  where
    parse [] = []
    parse ("push":n:xs) = Push (read n) : parse xs
    parse ("get":n:xs) = Get (read n) : parse xs
    parse ("set":n:xs) = Set (read n) : parse xs
    parse ("jump":n:xs) = Jump (read n) : parse xs
    parse (op:xs) = instruction op : parse xs
    instruction "load" = Load
    instruction "store" = Store
    instruction "halt" = Halt
    instruction "add" = Binary (+)
    instruction "mul" = Binary (*)
    instruction "xor" = Binary xor
    instruction "and" = Binary (.&.)
    instruction "shr" = Binary (\x n -> shiftR x (fromIntegral n))
    instruction "rot" = Binary (\x n -> rotateL x (fromIntegral n))
    instruction op = error ("Unknown opcode " ++ op)

execute :: V.Vector Op -> Word32 -> Int -> Word32
execute code seed loops = runST $ do
    memory <- M.replicate 256 0
    slots <- M.replicate 4 0
    M.write slots 0 seed
    M.write slots 3 (fromIntegral loops)
    let step pc stack = case (code V.! pc, stack) of
            (Push x, _) -> step (pc+1) (x:stack)
            (Get i, _) -> M.read slots i >>= \x -> step (pc+1) (x:stack)
            (Set i, x:xs) -> M.write slots i x >> step (pc+1) xs
            (Load, i:xs) -> M.read memory (fromIntegral i) >>= \x -> step (pc+1) (x:xs)
            (Store, i:x:xs) -> M.write memory (fromIntegral i) x >> step (pc+1) xs
            (Jump target, x:xs) -> step (if x == 0 then pc+1 else target) xs
            (Binary f, b:a:xs) -> step (pc+1) (f a b : xs)
            (Halt, _) -> M.read slots 1
            _ -> error "Stack underflow"
    step 0 []

run :: Word32 -> Int -> Word32
run = execute (assemble program)
