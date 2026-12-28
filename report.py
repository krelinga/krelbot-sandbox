"""Prints the average length, in minutes, of the sessions listed on standard input.

Each line holds a session's start and end, in milliseconds, separated by a space.
"""
import sys


def average_minutes(lines):
    lengths = [int(end) - int(start) for start, end in (line.split() for line in lines if line.strip())]
    return sum(lengths) / len(lengths) / 60_000 if lengths else 0.0


if __name__ == "__main__":
    print(f"{average_minutes(sys.stdin):.1f}")
