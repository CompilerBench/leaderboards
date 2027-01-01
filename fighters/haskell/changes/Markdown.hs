module Markdown (run) where

import Control.Monad (replicateM)
import Control.Monad.State.Strict (evalState)
import Data.Function (on)
import Data.List (groupBy, intercalate)
import Data.Text qualified as T
import Data.Word
import Kit

phrase :: Dice String
phrase = do
    n <- high 3
    unwords <$> replicateM (3+n) part
  where
    part = do
        dress <- high 4
        case dress of
            0 -> (\w -> "**" ++ w ++ "**") <$> word
            1 -> (\w -> "`" ++ w ++ "`") <$> word
            2 -> pure "<"
            3 -> pure "&"
            _ -> word

block :: Dice String
block = do
    kind <- high 3
    case kind of
        0 -> do
            level <- high 2
            ((replicate (1 + level `mod` 3) '#' ++ " ") ++) <$> phrase
        4 -> pure ""
        5 -> do
            n <- high 1
            cells <- replicateM (2+n) phrase
            pure ("| " ++ intercalate " | " cells ++ " |")
        _ | kind < 4 -> ("- " ++) <$> phrase
          | otherwise -> phrase

inline :: String -> String
inline = go False False
  where
    go _ _ [] = []
    go bold code ('*':'*':xs) = (if bold then "</b>" else "<b>") ++ go (not bold) code xs
    go bold code ('`':xs) = (if code then "</code>" else "<code>") ++ go bold (not code) xs
    go bold code ('<':xs) = "&lt;" ++ go bold code xs
    go bold code ('&':xs) = "&amp;" ++ go bold code xs
    go bold code (x:xs) = x : go bold code xs

tag :: String -> String -> String
tag name body = "<" ++ name ++ ">" ++ body ++ "</" ++ name ++ ">"

render :: String -> String
render = concatMap section . groupBy ((==) `on` wrapper) . lines
  where
    wrapper ('-':' ':_) = "ul"
    wrapper ('|':' ':_) = "table"
    wrapper _ = ""
    section [] = ""
    section group@(first:_) = case wrapper first of
        "" -> unlines [line s | s <- group, not (null s)]
        name -> tag name ('\n' : unlines (map line group)) ++ "\n"
    line ('-':' ':s) = tag "li" (inline s)
    line ('|':' ':s) = tag "tr" (concatMap (tag "td" . inline . T.unpack) cells)
      where cells = T.splitOn (T.pack " | ") (T.dropEnd 2 (T.pack s))
    line s@('#':_) = let (marks, content) = span (== '#') s
                     in tag ("h" ++ show (length marks)) (inline (drop 1 content))
    line s = tag "p" (inline s)

run :: Word32 -> Int -> Word32
run seed blocks = hashText (render document)
  where document = intercalate "\n" (evalState (replicateM blocks block) seed)
