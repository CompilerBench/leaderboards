import std;
import os;

var failed = 0;

fn expect(question: u8[:], want: u32) {
    let got = answer(question);
    if got != want {
        print(question, " gives ", got, " and not ", want);
        failed++;
    }
}
