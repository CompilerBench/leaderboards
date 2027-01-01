module Parse (run) where

import Control.Monad.State.Strict (evalState)
import Data.Bits
import Data.Char (digitToInt)
import Data.List (foldl')
import Data.Word
import Text.Parsec
import Text.Parsec.String (Parser)
import Kit

sheet :: Int -> Dice String
sheet terms = go 0 0
  where
    go i depth
        | i == terms = pure (replicate depth ')')
        | otherwise = do
            op <- if i == 0 then pure "" else do
                k <- high 4
                pure ([" + ", " - ", " * ", " / "] !! (k .&. 3))
            open <- high 2
            value <- roll
            close <- high 2
            let left = open == 0 && depth < 8
                right = close == 0 && (left || depth > 0)
                atom = if shiftR value 28 == 0 then "x" else show (shiftR value 8 .&. 65535)
            rest <- go (i+1) (depth + fromEnum left - fromEnum right)
            pure (op ++ ['(' | left] ++ atom ++ [')' | right] ++ rest)

expression :: Word32 -> Parser (Maybe Word32)
expression x = expr
  where
    symbol c = char c <* spaces
    expr = chainl1 term (liftA2 (+) <$ symbol '+' <|> liftA2 (-) <$ symbol '-')
    term = chainl1 factor (liftA2 (*) <$ symbol '*' <|> divide <$ symbol '/')
    divide _ (Just 0) = Nothing
    divide a b = liftA2 div a b
    factor = Just x <$ symbol 'x' <|> between (symbol '(') (symbol ')') expr <|> Just <$> number
    number = foldl' (\v d -> v*10 + fromIntegral (digitToInt d)) 0 <$> many1 digit <* spaces

run :: Word32 -> Int -> Int -> Word32
run seed terms rounds = foldl' step 0 [0 .. rounds-1]
  where
    text = evalState (sheet terms) seed
    step total i = case parse (expression (seed + fromIntegral i) <* eof) "sheet" text of
        Left err -> error (show err)
        Right value -> total * 33 + maybe 57005 id value
