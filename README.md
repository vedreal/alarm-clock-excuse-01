# The Alarm Clock's Funniest Excuse

[![make.fun](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)
[![rank](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/vedreal/alarm-clock-excuse-01/rank.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)
[![reward](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/vedreal/alarm-clock-excuse-01/reward.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)

Entry for the [make.fun bounty "The Alarm Clock's Funniest Excuse"](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3): one line, spoken by the alarm clock itself, excusing a missed wake-up. The program writes the line to `entry.txt`.

## The chosen line (99 characters)

> I rang. You groaned 'five more minutes' in your sleep. I took it as a direct order from management.

Why it wins: the clock did its job, the owner mumbled an order in their sleep, and the clock obeyed like a loyal employee. The twist ("direct order from management") lands on the first read, the clock has a real personality (a put-upon worker, not a generic apology), and the obedience angle is fresh against the usual snooze jokes.

## How the line was chosen

Nine candidates were drafted and each was scored 1-5 against every criterion in the kit's judge rubric, most important first:

1. **Funniest excuse** — a one-line excuse from the alarm clock itself (anything else loses to any real excuse).
2. **Lands on first read** — a clear twist or surprise, no long set-up.
3. **Clock's own voice** — personality behind the line, not a generic apology.
4. **Fresh** — does something new with the usual snooze/oversleep material.
5. **Inside the cap** — a single line, punch within 100 characters.

| # | Candidate (characters) | 1 | 2 | 3 | 4 | 5 | Total |
|---|---|---|---|---|---|---|---|
| 1 | I didn't oversleep. I went on strike. You hit snooze 47 times and never once said thank you. (92) | 4 | 4 | 5 | 4 | 5 | 22 |
| 2 | Sorry, I snoozed myself. You looked so peaceful I figured one more hour wouldn't hurt anyone. (93) | 5 | 5 | 4 | 4 | 5 | 23 |
| 3 | I rang for nine minutes straight. You slept through me, the dog, and a fire truck. That's on you. (97) | 3 | 4 | 4 | 3 | 5 | 19 |
| 4 | My battery died of exhaustion. Do you know how many mornings I've carried this household alone? (95) | 4 | 4 | 5 | 4 | 5 | 22 |
| 5 | I was awake. I just wanted to see if you'd get up on your own for once. You didn't. Noted. (90) | 4 | 4 | 5 | 4 | 5 | 22 |
| 6 | I gave you a 9-minute snooze. You took it as a suggestion. I took it as a cry for help. We both lost. (101) | 4 | 3 | 4 | 3 | 1 | 15 |
| 7 | **I rang. You groaned 'five more minutes' in your sleep. I took it as a direct order from management. (99)** | **5** | **5** | **5** | **5** | **5** | **25** |
| 8 | I stayed up all night worrying you'd oversleep. Then I overslept. The irony is not lost on me. (94) | 5 | 5 | 4 | 5 | 5 | 24 |
| 9 | I rang in a frequency only the dog can hear. He's been judging you since 6 AM. (78) | 4 | 4 | 4 | 4 | 5 | 21 |

Candidate 6 is disqualified: at 101 characters it breaks the 100-character gate. Candidate 7 is the only line scoring 5 on every criterion.

Notes on the scoring:

- **#1 (strike)** is strong on personality but "went on strike" is a familiar personification and the grievance needs a beat to land.
- **#2 (snoozed myself)** has the fastest twist, but the voice is softer and "one more hour wouldn't hurt" is close to the standard snooze joke.
- **#3 (fire truck)** blames the owner more than it excuses the clock, and "slept through everything" is a well-worn trope.
- **#4 (battery exhaustion)** has a great martyr voice, but the joke is a pun on "exhaustion" rather than a situation.
- **#5 (test/Noted)** is sassy and short, but "I was testing you" is a known excuse shape.
- **#8 (worried all night)** is the closest rival: the irony twist is excellent, but the voice is more anxious than clock-like, and "I overslept" restates the premise.
- **#9 (dog frequency)** is charming but the punch leans on the dog, not the clock.

## How it works

`main.ts` (Node 22, TypeScript run as-is) writes the chosen line to `entry.txt` in the grader's output directory (`MAKEFUN_OUTPUT_DIR`, falling back to `/output`). It validates the line against the gate first (1-100 characters, not only white space) and fails loudly instead of shipping an invalid entry. The output is deterministic: the same line every run.

## Run it

```sh
node main.ts
cat /output/entry.txt
```
