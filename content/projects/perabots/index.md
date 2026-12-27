---
title: PeraBots’26
date: 2026-12-05
category: Software
tags: [Node.js, SQLite, JavaScript]
summary: A live leaderboard and event desk for a line-following robotics competition.
status: Prototype plan
sample: true
featured: true
discussion: perabots
cover: images/perabots.svg
workflow:
  title: From a timed run to the live leaderboard
  steps:
    - title: Record
      detail: Enter the team, category and time.
    - title: Review
      detail: Check the pending run before approval.
    - title: Save
      detail: Store the approved result in SQLite.
    - title: Publish
      detail: Update the standings for that category.
---
## The moment before a result goes live

An operator types a time while an audience watches the projector. A misplaced decimal can put a team at the top. The interface needs a moment for review before the audience sees a change.

## Two views of one run

The desk would show a pending entry alongside the last confirmed result. Approval would save the run to SQLite and notify the display. Each category would have its own display URL to make switching scenes in vMix predictable.

## Keeping the display legible

Keep team names aligned while rows move. Animate only the positions that changed. If the display reconnects, request the latest approved snapshot before listening for more updates.

## Rehearsal

Try a tie, a correction and a network interruption with a sample roster. Check the projector from the last row of the hall and confirm that unapproved times stay private.
