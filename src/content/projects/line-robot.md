---
title: Line Following Robot
date: 2026-11-16
category: Robotics
tags: [C++, Embedded systems]
summary: An experiment in sensing, steering and recovering from a lost line.
status: Experiment plan
sample: true
featured: true
discussion: line-robot
cover: images/robot.svg
workflow:
  title: Line follower control loop
  steps:
    - title: Sense
      detail: Read reflected light across the sensor array.
    - title: Find the error
      detail: Measure how far the line is from the center.
    - title: Steer
      detail: Multiply the error by the steering gain.
    - title: Drive
      detail: Speed up one wheel and slow the other.
  feedback: Read the new line position after each correction.
---
## Reading the track

A strip of dark tape looks simple until a shadow crosses it. The first design question is how to distinguish a real turn from a change in reflected light.

## From sensors to wheels

Calibrate each reading against both floor and tape. Weight sensor locations by line strength to estimate the lateral error $e$. A proportional controller can then apply opposite corrections to the motors.

```cpp
float correction = gain * error;
left  = constrain(base + correction, 0, 255);
right = constrain(base - correction, 0, 255);
```

## Losing the line

If every reading is weak, the average becomes unreliable. A separate recovery state could slow the robot and search briefly toward its last known error before stopping.

## Next experiment

Log raw readings, estimated error and motor commands on the same time axis. Try a straight, a tight corner and a gap before changing the gain.
