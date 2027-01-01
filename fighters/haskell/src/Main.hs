module Main (main) where

import Data.Word
import System.IO (BufferMode(LineBuffering), hSetBuffering, stdout)
import Text.Printf (printf)
import Base64 qualified
import Bigint qualified
import Csv qualified
import Dates qualified
import Digest qualified
import Files qualified
import Json qualified
import Life qualified
import Lru qualified
import Markdown qualified
import Matrix qualified
import Mix qualified
import Nbody qualified
import Parse qualified
import Regex qualified
import Route qualified
import Shapes qualified
import Sieve qualified
import Snapshots qualified
import Sort qualified
import Squeeze qualified
import Trees qualified
import Vm qualified
import Words qualified

answer :: [String] -> IO Word32
answer (job:s:sizes) = case (job, map read sizes) of
    ("mix", [n])                 -> pure (Mix.run seed n)
    ("nbody", [n])               -> pure (Nbody.run seed n)
    ("matrix", [n])              -> pure (Matrix.run seed n)
    ("sieve", [n])               -> pure (Sieve.run seed n)
    ("sort", [n])                -> pure (Sort.run seed n)
    ("words", [n])               -> pure (Words.run seed n)
    ("route", [n])               -> pure (Route.run seed n)
    ("life", [n, rounds])        -> pure (Life.run seed n rounds)
    ("trees", [n, rounds])       -> pure (Trees.run seed n rounds)
    ("shapes", [n])              -> pure (Shapes.run seed n)
    ("lru", [n, rounds])         -> pure (Lru.run seed n rounds)
    ("snapshots", [n])           -> pure (Snapshots.run seed n)
    ("parse", [n, rounds])       -> pure (Parse.run seed n rounds)
    ("vm", [n])                  -> pure (Vm.run seed n)
    ("markdown", [n])            -> pure (Markdown.run seed n)
    ("squeeze", [n])             -> pure (Squeeze.run seed n)
    ("regex", [n])               -> pure (Regex.run seed n)
    ("bigint", [n, rounds])      -> pure (Bigint.run seed n rounds)
    ("json", [n])                -> pure (Json.run seed n)
    ("digest", [n, rounds])      -> pure (Digest.run seed n rounds)
    ("csv", [n])                 -> pure (Csv.run seed n)
    ("base64", [n])              -> pure (Base64.run seed n)
    ("dates", [n])               -> pure (Dates.run seed n)
    ("files", [n])               -> Files.run seed n
    _ -> fail ("Unknown question for " ++ job)
  where seed = read s
answer _ = fail "Expected a question"

main :: IO ()
main = do
    hSetBuffering stdout LineBuffering
    getContents >>= mapM_ (\line -> answer (words line) >>= printf "%08x\n") . lines
