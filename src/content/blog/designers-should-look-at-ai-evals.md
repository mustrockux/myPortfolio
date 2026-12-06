---
id: designers-should-look-at-ai-evals
title: I Built My Own AI Evals Course to Learn How Evals Work
subtitle: Why AI evaluation is an exciting place for designers to bring their expertise.
date: October 2026
readTime: 5 min read
tags: AI Evals, Product Design, AI
---

**AI evaluation is one of the most exciting places for designers to bring their expertise right now. I learned that by building my own course on it.**

This year, "AI competency" kept showing up in design interviews, and it meant something different almost every time. Sometimes it meant how I use AI in my own work. Sometimes it meant how I design AI features. More and more, it meant something I hadn't been asked before: how do you know the AI is any good?

That question is the heart of evals. When a role came up where evals were central, I knew I couldn't fake it. I didn't want to memorize terms. I wanted to understand the work well enough to have opinions about it. So I built myself a course.

## How I built it

I built the course in Claude Code, with Claude as my co-teacher. The source material came from the best place I could find: Hamel Husain and Shreya Shankar's book and lectures from their course, [AI Evals For Engineers & PMs](https://maven.com/parlance-labs/evals).

Their material is written for engineers and PMs. I adapted it for a designer, which meant three changes:

1. **Learn by doing, not reading.** Each lesson ended with something to make or judge, not a summary to reread.
2. **Look at real outputs early.** Hamel and Shreya push hard on reading your data before you measure it. I made that the first habit, not a later chapter.
3. **Always end at the user.** Every exercise asked one more question at the end: what does the person using this tool see, and what do they do next?

Then I practiced out loud. Claude ran mock sessions where it played the person across the table, gave me a messy eval problem, and pushed back on my answers. Those sessions taught me more than any reading did, because they showed me exactly where my thinking went soft.

## What stuck with me

The biggest lesson: an eval score is only as useful as the trust behind it. Here are the ideas I keep coming back to.

- **Averages hide failures.** A model can score well overall and still get worse on one language or one type of task. I'd seen this before in monitoring work, where an overall pass rate hid the one location that was failing. Look at the slices, not just the total.
- **Ask who got it wrong.** When a score drops, it might be the model. It might also be the question, or the evaluator scoring it. Blaming the model for a broken evaluator destroys trust fast.
- **Trust the judge only as far as it agrees with people.** Many teams use another AI model to score answers. That judge needs checking too: how often does it agree with humans using the same rubric?
- **Read the data before you measure it.** Open real examples and judge them one at a time. Patterns you find by reading beat a metric you picked in advance.
- **Numbers need care.** Write them down as you hear them. A drop from 88% to 71% is 17 points, not 17%. Always show how many examples sit behind a score.
- **Commit, then check.** In the mock sessions I kept handing the decision back to the other person. The better move was to say what I thought, then ask if it matched what they saw.

## Why designers belong here

Evals look like an engineering topic. Under the surface, a lot of the work is design work, and designers already have the skills for it.

- **Error analysis is research synthesis.** Hamel and Shreya teach a process of reading outputs, writing plain notes on what went wrong, then grouping those notes into failure types. Designers do this every time we turn interview notes into themes.
- **A rubric is a design spec.** Deciding what "good" looks like for an AI answer is a judgment about users and context. That's the question designers ask on every project.
- **Trust is an interface problem.** People need to know when to believe a score. Showing sample size, uncertainty, and where a number came from is information design.
- **Eval tools need designing too.** The people running evals are technical experts drowning in numbers. They need views that put regressions first, separate model failures from evaluator failures, and let experts drop into the raw data when they want to.

This is still an emerging area. The tools and the practices are being figured out right now. That's exactly why it's a good time for designers to step in, while the patterns are still being set.

## Build your own course

You don't need permission or a bootcamp to start. Here's what worked for me.

1. **Pick one strong source.** I used Hamel and Shreya's book and lectures. Go deep on one thing before going wide.
2. **Ask AI to turn it into lessons for you.** Tell it who you are and what you already know. Ask for exercises, not summaries.
3. **Practice out loud.** Have the AI play a skeptical teammate and give you real problems. Notice where you hesitate.
4. **Connect it to work you've already done.** I kept a list of moments from my own projects that matched each eval idea. That's where the ideas became mine.
5. **Write down what you learn.** A cheat sheet, a glossary, a blog post like this one. Writing shows you what you actually understand.

## The takeaway

I started this course to prepare for one conversation. I came out of it with a new area I want to keep working in. AI is only as useful as our ability to know when it's right, and designers are good at exactly that kind of question. If you're a designer wondering where your skills fit in AI, start with evals.

## Want to try the course?

It's coming soon.

## References

- [AI Evals For Engineers & PMs, Hamel Husain and Shreya Shankar](https://maven.com/parlance-labs/evals)
