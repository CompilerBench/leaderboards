module Dates (run) where

import Data.Time
import Data.Word
import Kit

run :: Word32 -> Int -> Word32
run seed n = maybe 0 foldHash (traverse check (take n (rolls seed)))
  where
    start = fromGregorian 1970 1 1
    check x = do
        let days = toInteger (x `mod` 40000)
            day = addDays days start
            text = formatTime defaultTimeLocale "%F" day
        parsed <- parseTimeM True defaultTimeLocale "%F" text
        if diffDays parsed start == days
            then Just (hashText (text ++ formatTime defaultTimeLocale " %u" day))
            else Nothing
