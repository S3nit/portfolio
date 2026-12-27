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
simulations:
  - id: steering
    type: custom
    title: Tune the steering
    source: ./simulations/steering/index.html
    height: 480
    description: Press Start, then tune the gains and watch the error graph.
models:
  - id: robot
    title: Line follower · Concept model
    file: ./models/robot.glb
    poster: ./images/robot.svg
    annotations:
      - name: Sensor array
        position: 0.026m 0.018m 0.083m
        description: Seven sensors across the front measure where the tape sits under the robot.
      - name: Controller
        position: 0m 0.046m 0.013m
        description: The controller estimates lateral error and sends a speed command to each motor.
      - name: Drive wheels
        position: 0.081m 0.029m -0.012m
        description: Different wheel speeds steer the robot toward the line.
workflow:
  title: Line follower control loop
  steps:
    - id: position
      title: Line position
      detail: Weight each sensor by its line strength.
    - id: quality
      title: Line strength
      detail: Sum the readings to check visibility.
    - id: steer
      title: Steer
      detail: If visible, multiply the offset by the gain.
    - id: recover
      title: Recover
      detail: If lost, search briefly, then stop.
    - id: drive
      title: Drive
      detail: Apply the left and right motor speeds.
  connections: |
    position -> steer
    quality -> steer, recover
    steer -> drive
    recover -> drive
    drive ~> position, quality
  feedback: After the wheels move, measure both position and strength again.
pdfs:
  - title: Line follower field notes
    file: documents/line-follower.pdf
---
## Reading the track

A strip of dark tape looks simple until a shadow crosses it. The first design question is how to distinguish a real turn from a change in reflected light.

::model[robot]

## From sensors to wheels

Calibrate each reading against both floor and tape. Weight sensor locations by line strength to estimate the lateral error $e$. A proportional controller can then apply opposite corrections to the motors.

```cpp
float correction = gain * error;
left  = constrain(base + correction, 0, 255);
right = constrain(base - correction, 0, 255);
```

The example above uses proportional steering. Try adding integral and derivative control below. Start the robot, increase its speed, then adjust the gains to bring the error closer to zero.

::simulation[steering]

## Losing the line

If every reading is weak, the average becomes unreliable. A separate recovery state could slow the robot and search briefly toward its last known error before stopping.

## Next experiment

Log raw readings, estimated error and motor commands on the same time axis. Try a straight, a tight corner and a gap before changing the gain.
