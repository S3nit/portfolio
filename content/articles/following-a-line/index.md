---
title: Teaching a Robot to Follow a Line
date: 2026-12-08
category: Engineering
tags: [robotics, control]
summary: The difference between seeing a line and knowing how to steer.
sample: true
simulations:
  - id: offset
    type: custom
    title: Find the line
    source: ./simulations/offset/index.html
    height: 348
    description: Adjust the sensor strengths to see the estimated line position.
pdfs:
  - title: Line follower field notes
    file: documents/line-follower.pdf
---
## Start with a ruler

Place three sensors across the front of a robot. Give their positions the values −1, 0 and 1. Suppose the right sensor sees a dark line and the other two see bright floor. We want the controller to receive a positive number.

## Find the centre

Let $L$, $C$ and $R$ represent calibrated line strengths, where a larger value means a stronger signal. The weighted average is

$$
e = \frac{R-L}{L+C+R}
$$

A line directly under the middle sensor gives zero. So does a wide stripe covering all three sensors equally. The same estimate can describe two very different situations.

::simulation[offset]

## Keep the original readings

Before throwing away the sensor values, check their sum. If almost no signal remains, there’s little reason to trust the estimate.

```js
function offset(left, centre, right, threshold) {
  const total = left + centre + right
  if (total <= threshold) return null
  return (right - left) / total
}
```

Here, returning `null` gives the controller a chance to slow down. Returning zero would tell it to drive straight ahead at exactly the moment it has lost its guide.
