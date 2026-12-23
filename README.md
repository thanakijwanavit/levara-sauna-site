# Pool-View Dual Sauna Suite — Hinoki

A luxury 3-room sauna suite featuring traditional electric and infrared saunas with pool views.

## Project Overview

| Dimension | Value |
|-----------|-------|
| Footprint | 2.95m (W) × 4.62m (L) |
| Ceiling Height | 3.50m (structural) |
| Total Capacity | 10 people (8 comfortable) |

## Rooms

1. **Vestibule / Cool-down** — Entry area with pool-facing window
2. **Infrared Sauna** — Lower temp (45–60°C), carbon/ceramic panels
3. **Electric Sauna** — Traditional high temp (75–90°C), stone heater

## Project Structure

```
levara-sauna/
├── 01-drawings/           # CAD files and technical drawings
│   ├── floor-plans/
│   ├── elevations/
│   ├── sections/
│   └── details/
├── 02-specifications/     # Technical specifications
│   ├── materials/
│   ├── mechanical/
│   ├── electrical/
│   └── finishes/
├── 03-schedules/          # Equipment and material schedules
├── 04-calculations/       # Heat load, structural, MEP calcs
├── 05-submittals/         # Vendor submittals and cut sheets
├── 06-renderings/         # 3D visuals and presentations
├── 07-site-docs/          # Site photos, surveys, existing conditions
├── 08-contracts/          # Contracts and legal documents
└── 09-correspondence/     # Meeting notes, emails, RFIs
```

## Key Requirements

- Both saunas connected via internal door
- Dropped sauna ceilings at 2.2–2.3m for efficiency
- Pool-view window in vestibule (not saunas)
- Hinoki wood interior cladding
- Dedicated electrical circuits per heater type

## Quick Links

- [Design Specifications](pool-view-dual-sauna-suite-design-specs.md)
- [Material Schedule](03-schedules/material-schedule.md)
- [Equipment Schedule](03-schedules/equipment-schedule.md)

## Where it is served

https://levara-sauna.tenxor.sh/ (the github.io address forwards there). To publish a change on m128: copy the folder, rename the two PDFs in `drawings/` that have spaces in their names to `sauna-v4.pdf` and `room-full-report.pdf`, change the four links to `sauna%20v4.pdf` in `docs.html` and `docs-th.html`, then run `python3 -B ~/ai/scripts/demo-site/demo_site.py update levara-sauna <copy>`.
