# Senithu Sethmin • Portfolio

## Project workflows

Edit the `workflow` field between the opening and closing `---` in a project file under `src/content/projects/`. The list order sets the direction of the arrows. For example, the line follower uses this configuration.

```yaml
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
```

Use at least two steps. Only each step's `title` is required. The overall title and step details are optional. Include `feedback` to connect the last block back to the first and describe the loop. Omit it for a one-way sequence. Omit the entire workflow to hide the diagram. Phones and flows with more than four steps use a vertical layout.
