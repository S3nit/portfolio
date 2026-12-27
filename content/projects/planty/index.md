---
title: "PLANTY — Advanced Plant Analysis System"
date: 2026-03-01
period: February–March 2026
category: Embedded systems
tags: [Arduino, C++, Python, Streamlit, IoT, Data analysis]
summary: A multi-sensor plant monitoring prototype that connects an Arduino, a live dashboard and predictive analysis to help understand when a plant needs water.
status: Completed team project
featured: true
discussion: planty
cover: ./images/planty.webp
thumbnail: ./images/planty-illustration.webp
coverFit: contain
repo: https://github.com/S3nit/A17-COM_PROJ
contributors:
  - name: Lithika Lakdula
    linkedin: https://www.linkedin.com/in/lithika-lakdula-aba123386/
  - name: Sanvidu Weerakoon
    linkedin: https://www.linkedin.com/in/sanvidu-weerakoon-a052b9381/
  - name: Suharie Perera
    linkedin: https://www.linkedin.com/in/suharie-perera-6a7864344/
  - name: Ravindu Wijethunge
    linkedin: https://lk.linkedin.com/in/ravindhu-wijethunge
  - name: Eshana Samarawickrama
    linkedin: https://lk.linkedin.com/in/eshana-samarawickrama-092ab6306
timeline:
  description: February–March 2026 · Team A17
  steps:
    - title: Build the sensor prototype
      description: Connected six environmental measurements to an Arduino Mega and displayed the readings on a touchscreen.
      link: "#hardware-and-sensing"
    - title: Record and visualize readings
      description: Logged timestamped samples in CSV and built a Streamlit dashboard to compare conditions over time.
      link: "#software-and-monitoring"
    - title: Estimate when the soil will dry
      description: Used the moisture trend to estimate when the reading would reach the watering threshold.
      link: "#results-and-prediction"
downloads:
  items:
    - title: PLANTY project report
      group: Documentation
      file: ./documents/planty-report.pdf
    - title: Soil moisture forecast
      group: Results
      file: ./images/planty-forecast.png
    - title: Hydration and evaporation
      group: Results
      file: ./images/planty-moisture.png
    - title: Temperature and relative humidity
      group: Results
      file: ./images/planty-temperature-humidity.png
workflow:
  title: Sensor data to plant care insights
  steps:
    - id: sensors
      title: Environmental sensors
      detail: Temperature, humidity, pressure, soil moisture, TDS and light.
    - id: arduino
      title: Arduino Mega
      detail: Sample and validate readings every two seconds.
    - id: display
      title: Touchscreen
      detail: Show vitals and the animated plant face.
    - id: logger
      title: Serial logger
      detail: Append timestamped readings to CSV.
    - id: analysis
      title: Analysis
      detail: Calculate derived metrics and estimate the drying trend.
    - id: weather
      title: Outdoor weather
      detail: Fetch current conditions from OpenWeatherMap.
    - id: dashboard
      title: Streamlit dashboard
      detail: Live charts, health indicators and watering guidance.
  connections: |
    sensors -> arduino
    arduino -> display, logger
    logger -> analysis, dashboard
    weather -> dashboard
    analysis -> dashboard
  feedback: Monitoring runs continuously; watering decisions remain with the user.
pdfs:
  - title: "CO1010 — Team A17 project report"
    file: ./documents/planty-report.pdf
projectCarousel:
  interval: 5000
  autoplay: true
  slides:
    - image: ./images/planty.webp
      alt: PLANTY prototype with a plant, sensor probes and touchscreen
      caption: Original PLANTY prototype
      fit: contain
    - image: ./images/planty-temperature-humidity.png
      caption: Temperature and relative humidity trends — original report figure
    - image: ./images/planty-moisture.png
      caption: Soil hydration and evaporation patterns — original report figure
    - image: ./images/planty-forecast.png
      caption: Soil moisture depletion and linear-regression forecast — original report figure
simulations:
  - id: moisture
    type: custom
    title: Soil moisture prediction
    source: ./simulations/moisture/index.html
    height: 420
    description: Change the starting reading and drying rate to see when the soil reaches the threshold.
---
## Project overview

PLANTY was developed as a semester team project by **Team A17** for CO1010 at the Faculty of Engineering, University of Peradeniya (February–March 2026). It brings together embedded electronics, a local user interface and data analysis to make the environment around a plant easier to understand.

## Hardware and sensing

An Arduino Mega collects six environmental measurements: temperature, relative humidity, atmospheric pressure (BME280), soil moisture (capacitive HW-280), total dissolved solids (TDS probe) and light intensity (LDR). An ILI9341 touchscreen lets the user switch between live readings and an animated plant face that reacts to sensor conditions.

## Software and monitoring

The firmware streams readings over serial to a Python logger, which saves timestamped observations in CSV. A Streamlit dashboard refreshes live measurements and charts, including derived indicators such as vapor pressure deficit (VPD), temperature-compensated TDS and pressure changes. Outdoor weather data helps contextualize watering recommendations.

## Results and prediction

The team observed daily temperature and humidity cycles, repeated irrigation spikes and faster soil-moisture depletion during daylight. The report describes a minimum temperature near 18°C and peaks around 32–33°C in the monitored environment.

A linear-regression model uses the recent drying rate to estimate when soil moisture will reach a selected wilting threshold.

![Soil moisture rises after watering, then declines. The projection reaches a sensor reading of 300 around March 19.](./images/planty-forecast.png "The purple line shows measured soil moisture. The dashed orange line projects when it will reach the dotted threshold.")

In this example, the model predicted that soil moisture would reach the threshold in about 185 hours. The estimate depends on sensor calibration, plant species and environmental conditions.

::simulation[moisture]

## Lessons learned

The project combined hardware integration, sensor validation, data logging, visualization and predictive modelling. AI-assisted development helped with software optimization and plotting, while biological assumptions and wilting thresholds required manual review.

The original report is included below, and its figures can be viewed in the image slideshow above. The source repository contains firmware, the Python dashboard and data-analysis scripts.
