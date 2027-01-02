#include <fcntl.h>
#include <unistd.h>
#include "kit.h"

num files(num d, num n, num) {
    str path = "chore.txt";
    char *buf = need((ulong)n * 8 + 8), *w = buf;
    while (n--) w = say(w, &d), *w++ = '\n';
    ssize_t len = w - buf, got = 0, r;
    int fd = open(path, O_WRONLY | O_CREAT | O_TRUNC, 0600);
    if (fd < 0 || write(fd, buf, len) != len) return close(fd), drop(buf), 0;
    close(fd);
    fd = open(path, O_RDONLY);
    if (fd < 0) return drop(buf), 0;
    while (got < len && (r = read(fd, buf + got, len - got)) > 0) got += r;
    close(fd), unlink(path);
    num total = 0;
    for (char *p = buf, *e; p < buf + got; p = e + 1)
        e = memchr(p, '\n', buf + got - p), total = fold(total, hash(p, e - p));
    return drop(buf), total;
}
