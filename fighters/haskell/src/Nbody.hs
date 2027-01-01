{-# LANGUAGE DeriveAnyClass #-}
module Nbody (run) where

import Control.DeepSeq (NFData, force)
import Data.Bits (shiftR)
import Data.List (foldl', iterate', mapAccumL, tails)
import Data.Word
import GHC.Generics (Generic)
import Kit

data Vec = Vec !Double !Double !Double deriving (Generic, NFData)
data Body = Body !Vec !Vec !Double deriving (Generic, NFData)

add, sub :: Vec -> Vec -> Vec
add (Vec x y z) (Vec a b c) = Vec (x+a) (y+b) (z+c)
sub (Vec x y z) (Vec a b c) = Vec (x-a) (y-b) (z-c)

scale :: Double -> Vec -> Vec
scale s (Vec x y z) = Vec (x*s) (y*s) (z*s)

norm2 :: Vec -> Double
norm2 (Vec x y z) = x*x + y*y + z*z

pull :: Body -> Body -> (Body, Body)
pull (Body p v m) (Body q w n) =
    (Body p (sub v (scale (n*k) delta)) m, Body q (add w (scale (m*k) delta)) n)
  where
    delta = sub p q
    r2 = norm2 delta
    k = 0.01 / (r2 * sqrt r2)

step :: [Body] -> [Body]
step = map move . accelerate
  where
    move (Body p v m) = Body (add p (scale 0.01 v)) v m
    accelerate [] = []
    accelerate (a:rest) = let (b, others) = mapAccumL pull a rest in b : accelerate others

energy :: [Body] -> Double
energy bodies = foldl' (-) kinetic potential
  where
    kinetic = sum [m * norm2 v / 2 | Body _ v m <- bodies]
    potential = [m*n / sqrt (norm2 (sub p q)) | Body p _ m : rest <- tails bodies, Body q _ n <- rest]

run :: Word32 -> Int -> Word32
run seed steps = truncate (abs (energy (iterate' (force . step) bodies !! steps)) * 1e7 + 0.5)
  where
    sun = 4 * pi * pi
    bodies = Body (Vec 0 0 0) (Vec 0 0 0) sun : zipWith planet [1 .. 4] (rolls seed)
    planet i x = Body (Vec far 0 (far/16)) (Vec 0 (sqrt (sun/far)) 0) (sun/(1000*i))
      where far = 3*i + fromIntegral (shiftR x 24) / 256
