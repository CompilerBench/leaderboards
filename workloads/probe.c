/* Lightweight Linux benchmark clock. stdout carries only resource evidence. */
#define _GNU_SOURCE
#include <errno.h>
#include <fcntl.h>
#include <signal.h>
#include <stdio.h>
#include <stdlib.h>
#include <sys/resource.h>
#include <sys/wait.h>
#include <time.h>
#include <unistd.h>

static long long clock_ns(void) {
    struct timespec ts;
    if (clock_gettime(CLOCK_MONOTONIC, &ts) != 0) { perror("clock_gettime"); exit(125); }
    return 1000000000LL * ts.tv_sec + ts.tv_nsec;
}

static long long timeval_ns(struct timeval tv) {
    return 1000000000LL * tv.tv_sec + 1000LL * tv.tv_usec;
}

int main(int argc, char *argv[]) {
    int status = 0;
    struct rusage usage;
    if (argc < 4) return 125;
    int out = open(argv[1], O_WRONLY | O_CREAT | O_TRUNC, 0600);
    int err = open(argv[2], O_WRONLY | O_CREAT | O_TRUNC, 0600);
    if (out < 0 || err < 0) { perror("open logs"); return 125; }
    long long start = clock_ns();
    pid_t pid = fork();
    if (pid < 0) { perror("fork"); return 125; }
    if (pid == 0) {
        if (dup2(out, STDOUT_FILENO) < 0 || dup2(err, STDERR_FILENO) < 0) _exit(126);
        close(out); close(err);
        execv(argv[3], &argv[3]);
        perror("execv");
        _exit(127);
    }
    close(out); close(err);
    int rc;
    do { rc = wait4(pid, &status, 0, &usage); } while (rc < 0 && errno == EINTR);
    long long elapsed = clock_ns() - start;
    if (rc < 0) { perror("wait4"); return 125; }
    printf("%lld %lld %lld %ld %d %d\n", elapsed, timeval_ns(usage.ru_utime),
           timeval_ns(usage.ru_stime), usage.ru_maxrss,
           WIFEXITED(status) ? WEXITSTATUS(status) : -1,
           WIFSIGNALED(status) ? WTERMSIG(status) : 0);
    return 0;
}

