{-# LANGUAGE DeriveAnyClass #-}
module Json (run) where

import Control.Monad (replicateM)
import Control.Monad.State.Strict (evalState)
import Data.Aeson
import Data.Word
import GHC.Generics (Generic)
import Kit

data Person = Person
    { id :: Int
    , name :: String
    , score :: Word32
    , good :: Bool
    , tags :: [String]
    } deriving (Generic, FromJSON)

instance ToJSON Person where
    toEncoding = genericToEncoding defaultOptions

person :: Int -> Dice Person
person i = Person i <$> word <*> (fromIntegral <$> high 20) <*> ((== 1) <$> high 1)
                    <*> (high 2 >>= flip replicateM word)

run :: Word32 -> Int -> Word32
run seed n = case eitherDecode (encode people) of
    Left message -> error message
    Right records -> foldHash (map value records)
  where
    people = evalState (mapM person [0 .. n-1]) seed
    value (Person i who points ok labels) =
        fromIntegral (i + length who + length labels) + if ok then points else 0
