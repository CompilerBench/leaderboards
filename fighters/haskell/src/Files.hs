module Files (run) where

import Control.Exception (bracket)
import Control.Monad (replicateM)
import Control.Monad.State.Strict (evalState)
import Data.ByteString.Char8 qualified as B
import Data.Word
import System.Directory (removeFile)
import System.IO (hClose, openTempFile)
import Kit

run :: Word32 -> Int -> IO Word32
run seed n = bracket (openTempFile "." "chore.txt") cleanup $ \(path, handle) -> do
    B.hPut handle (B.pack (unlines (evalState (replicateM n word) seed)))
    hClose handle
    foldHash . map fnv . B.lines <$> B.readFile path
  where cleanup (path, handle) = hClose handle >> removeFile path
