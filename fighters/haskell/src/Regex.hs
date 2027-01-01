module Regex (run) where

import Control.Monad (replicateM)
import Control.Monad.State.Strict (evalState)
import Data.Bits ((.&.))
import Data.ByteString.Char8 qualified as B
import Data.Word
import Text.Regex.TDFA
import Kit

piece :: Dice String
piece = do
    kind <- high 2
    name <- word
    number <- if kind == 0 || kind == 2 then show . (.&. 255) <$> high 12 else pure ""
    if kind == 3 then pure name else do
        host <- word
        suffix <- if kind == 2 then pure "xyz" else (["com","org","net"] !!) . (`mod` 3) . fromIntegral <$> roll
        pure (name ++ number ++ "@" ++ host ++ "." ++ suffix)

run :: Word32 -> Int -> Word32
run seed n = foldHash [fromIntegral (pos + len) | (pos, len) <- getAllMatches matches]
  where
    text = B.pack (unwords (evalState (replicateM n piece) seed))
    matches = text =~ ("[a-z]+[0-9]+@[a-z]+\\.(com|org|net)" :: String) :: AllMatches [] (Int, Int)
