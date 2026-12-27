---
title: Pico
date: 2026-12-18
category: Artificial Intelligence
tags: [Python, Local AI]
summary: A tiny desktop companion exploring natural movement and on-device AI.
status: Concept
sample: true
featured: true
discussion: pico
cover: images/pico.svg
workflow:
  title: How Pico reacts to a moving window
  steps:
    - title: Observe
      detail: Detect a change in the window position.
    - title: Wait
      detail: Ignore brief or repeated movements.
    - title: React
      detail: Glance toward the edge or walk over.
    - title: Rest
      detail: Allow a pause before reacting again.
---
## A quiet companion

A desktop pet shares space with whatever you are trying to finish. If it follows every pointer movement, even a charming character quickly becomes a distraction. Pico starts with a constraint. It should be easy to forget it’s there.

## Designing the movement

Imagine dragging a window across the screen. Pico looks toward the moving edge, waits a beat and settles back into place. A small delay lets the gaze feel deliberate. A cooldown prevents a dozen tiny mouse movements from triggering a dozen glances.

## Separating motion from conversation

The proposed design gives an animation controller a handful of states, including rest, glance and walk. A separate worker would load a small language model only when chat opens. Movement should keep working even if the model takes several seconds to reply.

## What to test

Compare two versions with different idle intervals during a reading task. Ask when people first noticed Pico and whether they lost their place. Measure idle memory separately from the cost of opening chat.
