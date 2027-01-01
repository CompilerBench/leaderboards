module Csv (run) where

import Control.Monad (replicateM)
import Control.Monad.State.Strict (evalState)
import Data.Csv qualified as Csv
import Data.Map.Strict qualified as M
import Data.Vector qualified as V
import Data.Word
import Text.Read (readMaybe)
import Kit

cities :: [String]
cities = ["cairo", "lima", "oslo", "tokyo"]

row :: Dice (String, String, String)
row = do
    city <- (cities !!) <$> high 2
    quoted <- high 1
    note <- word
    extra <- if quoted == 1 then (\w -> ", \"" ++ w ++ "\"") <$> word else pure ""
    amount <- high 12
    missing <- high 3
    pure (city, note ++ extra, if missing == 0 then "n/a" else show amount)

run :: Word32 -> Int -> Word32
run seed n = case Csv.decode Csv.HasHeader table of
    Left message -> error message
    Right (records :: V.Vector (String, String, String)) ->
        let rows = zip [1..] (V.toList records)
            sums = M.fromListWith (+) [(city, amount + fromIntegral (length note))
                                      | (_, (city, note, field)) <- rows, Just amount <- [readMaybe field]]
            bad = [i | (i, (_, _, "n/a")) <- rows]
        in foldHash ([M.findWithDefault 0 city sums | city <- cities] ++ bad)
  where
    table = Csv.encode (("city", "note", "amount") : evalState (replicateM n row) seed)
