#ifndef TEST_H
#define TEST_H
#ifdef ARENA_UNITY
#define assert(x) do { if (!(x)) _Exit(1); } while (0)
#else
#include <assert.h>
#endif
#include "../jobs/kit.h"
#endif
