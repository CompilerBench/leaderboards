#include <glaze/json.hpp>

#include <vector>

#include "kit.h"

struct Person {
    uint32_t id;
    std::string name;
    uint32_t score;
    bool good;
    std::vector<std::string> tags;
};

uint32_t json(uint32_t seed, uint32_t n, uint32_t) {
    Dice dice{seed};
    std::vector<Person> people;
    for (uint32_t id = 0; id < n; id++) {
        people.push_back({id, dice.word(), dice.roll() >> 12, dice.roll() >> 31 == 1, std::vector<std::string>(dice.roll() >> 30)});
        for (std::string &tag : people.back().tags) tag = dice.word();
    }
    std::string text;
    if (glz::write_json(people, text)) return 0;
    std::vector<Person> back;
    if (glz::read_json(back, text)) return 0;
    uint32_t total = 0;
    for (const Person &p : back)
        total = total * 31 + p.id + static_cast<uint32_t>(p.name.size() + p.tags.size()) + (p.good ? p.score : 0);
    return total;
}
