---
id: to-agentify-or-not
title: To agentify or Not
subtitle: Agentify a step only if it saves real work, repeats often, and its result can be checked.
date: September 2026
readTime: 4 min read
tags: AI, Product Design, Workflows
---

**Not every step should be handed to an agent.**

The tempting move is to agentify a workflow because it is slow, or because an agent demo looks like progress. I started asking a narrower question. Which step, if any, is actually ready?

A step is ready when three things are true. People already follow the same steps. The work happens often enough that handing it off saves real time. And someone, or something, can tell whether the result is right before it matters. Only a step that passes all three gets the agent.

## Is it a set of known steps?

Start with the workflow, not the model. If people already follow the same steps each time, an agent can follow them too. If every case needs fresh judgment, it stays with people.

I look for three signs:

- The steps can be written down.
- Experts agree on the order.
- Exceptions are rare and easy to spot.

If any of those fail, the step is not a candidate. It stays with the person who already knows how to handle the odd case.

## Does it run often enough to be worth it?

An agent earns its place on work that happens many times a day. The same input should lead to the same path, so the work can run at scale without a person steering every run.

- It happens many times a day.
- The same input leads to the same steps.
- Each run saves real work, and it adds up.

A clever agent on a task that happens twice a month is a project. A plain agent on a task that happens all day is a product.

## Can you check the result?

If you can't tell whether the agent got it right, you can't trust it to act. Look for an output you can measure, ideally checked automatically before a person sees it.

- There's a clear definition of done.
- A test, sandbox, or eval can check it.
- Mistakes are caught before they reach customers.

This is the question I refuse to skip. An agent that cannot be checked is asking someone to trust a result they cannot see.

## Passed all three? Add the agent.

Start with the agent preparing the work and a person deciding. Widen its role only as evaluations prove it out, and keep anything hard to undo with people until its result can be checked first.

- The agent proposes. A person decides.
- Evidence comes with every suggestion.
- Re-check the criteria as the agent earns trust.

<figure class="blog-figure">
  <div class="agentify-board">
    <ol class="agentify-steps">
      <li>
        <span class="agentify-num">01</span>
        <p class="agentify-kicker">Repeatable</p>
        <p>Known steps, in an order experts agree on.</p>
      </li>
      <li>
        <span class="agentify-num">02</span>
        <p class="agentify-kicker">Scale</p>
        <p>The same input takes the same path, many times a day.</p>
      </li>
      <li>
        <span class="agentify-num">03</span>
        <p class="agentify-kicker">Measurable</p>
        <p>A test, sandbox, or eval can tell if it worked.</p>
      </li>
      <li>
        <span class="agentify-num agentify-num--pass">04</span>
        <p class="agentify-kicker">Agent</p>
        <p>It prepares the work. A person still decides.</p>
      </li>
    </ol>
    <p class="agentify-note">A no at any step stops the line. That work stays with people.</p>
  </div>
  <figcaption>Four questions, in order. Only the last one adds an agent.</figcaption>
</figure>

And around again. The four questions are a loop, not a launch checklist. As the agent earns trust, walk the same steps again.

## A failed build, walked one step at a time

I walked each step of a code change's journey, from a failed build toward production, through the same questions.

<figure class="blog-figure">
  <ol class="agentify-cases">
    <li>
      <p class="agentify-kicker">01 · Passes</p>
      <h3 class="agentify-name">Triage failed changes</h3>
      <p>The agent checks the diff, recent merges, and the test's flake history, then proposes a likely cause with the evidence attached.</p>
      <p class="agentify-kicker">Person decides</p>
    </li>
    <li>
      <p class="agentify-kicker">02 · Passes</p>
      <h3 class="agentify-name">Draft the fix</h3>
      <p>For known failure types, the agent drafts a patch and verifies it in a sandbox before anyone sees it.</p>
      <p class="agentify-kicker">Person approves</p>
    </li>
    <li class="agentify-hold">
      <p class="agentify-kicker">03 · Not yet</p>
      <h3 class="agentify-name">Auto-merge in production</h3>
      <p>Mistakes here reach customers and are hard to undo. The result can't be safely checked before the agent acts.</p>
      <p class="agentify-kicker">Revisit later</p>
    </li>
  </ol>
  <figcaption>The same change, three steps. Two pass. One stays with people.</figcaption>
</figure>

Triage qualifies because it is many steps, many times a day, and the cause can be checked against what the engineer finds. Drafting a fix qualifies because failure patterns repeat, and a sandbox run checks the result before a person does. Auto-merge does not qualify yet. Revisit it once triage and drafts pass the evaluation gate.

<div class="agentify-rule">
  <p class="agentify-rule-label">To agentify or not</p>
  <p class="agentify-rule-line">Agentify a step only if it saves real work, repeats often, and its result can be checked.</p>
</div>

## Where I use it

The same test is the [Agentic Experience](/experiments/agentic-experience) framework: four steps you can turn through, then walk again. I used it while designing [Baton](/work/baton), an agent workflow that carries context so a change stays observable.

## The takeaway

Agentifying is a decision about a step, not a strategy for a product. Most of a workflow should stay with people. The steps that pass are the ones an agent can carry without asking someone to trust a result they cannot check.
