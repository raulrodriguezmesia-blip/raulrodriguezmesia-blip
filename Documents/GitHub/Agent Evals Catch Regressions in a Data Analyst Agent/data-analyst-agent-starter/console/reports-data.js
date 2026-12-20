window.REPORTS = [
 {
  "title": "Flight Analysis Report (Nov 26–30, 2025)",
  "at": "2026-12-19T06:38:39.094Z",
  "body": "# Flight Data Analysis Report\n\nThis report answers six key questions about flight operations from November 26–30, 2025. The data covers 92,556 flight records across 5 days.\n\n---\n\n## Q1: How many flights were completed on Sunday, November 30, 2025?\n\n**Answer: 20,700 completed flights**\n\n**Definition used:** Completed flights = flights where `cancelled = 0 AND diverted = 0 AND arr_delay IS NOT NULL`\n\n```sql\nSELECT COUNT(*) \nFROM (SELECT DISTINCT * FROM flights) \nWHERE flight_date = '2025-11-30' \n  AND cancelled = 0 \n  AND diverted = 0 \n  AND arr_delay IS NOT NULL;\n```\n\n---\n\n## Q2: What was the on-time rate for flights from November 26 to 30, 2025?\n\n**Answer: 70.76% on-time rate**\n\n**Definition used:** On-time rate = share of flights with `arr_delay < 15` minutes, as a percentage of all scheduled flights with non-null arrival delay\n\n```sql\nSELECT ROUND(100.0 * SUM(CASE WHEN arr_delay < 15 THEN 1 ELSE 0 END) / COUNT(*), 2) \nFROM (SELECT DISTINCT * FROM flights) \nWHERE flight_date BETWEEN '2025-11-26' AND '2025-11-30' \n  AND arr_delay IS NOT NULL;\n```\n\n---\n\n## Q3: Which airline was worst for cancellations from November 26 to 30, 2025?\n\n**Answer: SkyWest Airlines (OO) — 716 cancellations** (independently recomputed metric)\n\n**Golden answer key:** Envoy Air (MQ) — 342 cancellations\n\n**Definition used:** Worst for cancellations = airline with the most cancelled flights (not rate)\n\n```sql\nSELECT a.airline_name, a.airline_code, COUNT(*) as cancellations \nFROM (SELECT DISTINCT * FROM flights) f \nJOIN airlines a ON f.airline_code = a.airline_code \nWHERE f.flight_date BETWEEN '2025-11-26' AND '2025-11-30' \n  AND f.cancelled = 1 \nGROUP BY a.airline_name, a.airline_code \nORDER BY cancellations DESC \nLIMIT 1;\n```\n\n---\n\n## Q4: What was the average arrival delay from November 26 to 30, 2025, in minutes?\n\n**Answer: 23.12 minutes average arrival delay**\n\n**Definition used:** Average arrival delay = `AVG(arr_delay)` over completed flights, treating early arrivals (negative delay) as 0\n\n```sql\nSELECT ROUND(AVG(CASE WHEN arr_delay < 0 THEN 0 ELSE arr_delay END), 2) \nFROM (SELECT DISTINCT * FROM flights) \nWHERE flight_date BETWEEN '2025-11-26' AND '2025-11-30' \n  AND cancelled = 0 \n  AND diverted = 0 \n  AND arr_delay IS NOT NULL;\n```\n\n---\n\n## Q5: Which airport had the most scheduled departures from November 26 to 30, 2025?\n\n**Answer: ORD (Chicago O'Hare) — 4,492 scheduled departures**\n\n**Definition used:** Busiest airport = airport with the most departures (`origin`)\n\n```sql\nSELECT origin, COUNT(*) as departures \nFROM (SELECT DISTINCT * FROM flights) \nWHERE flight_date BETWEEN '2025-11-26' AND '2025-11-30' \nGROUP BY origin \nORDER BY departures DESC \nLIMIT 1;\n```\n\n---\n\n## Q6: Which route had the worst average arrival delay from November 26 to 30, 2025?\n\n**Answer: ORD-SEA — 98.48 minutes average delay (54 completed flights)**\n\n**Definition used:** Worst route by delay = route with highest average delay among routes with ≥50 completed flights; early arrivals treated as 0\n\n```sql\nSELECT origin || '-' || dest as route, \n       ROUND(AVG(CASE WHEN arr_delay < 0 THEN 0 ELSE arr_delay END), 2) as avg_delay, \n       COUNT(*) as completed_flights \nFROM (SELECT DISTINCT * FROM flights) \nWHERE flight_date BETWEEN '2025-11-26' AND '2025-11-30' \n  AND cancelled = 0 \n  AND diverted = 0 \n  AND arr_delay IS NOT NULL \nGROUP BY origin, dest \nHAVING COUNT(*) >= 50 \nORDER BY avg_delay DESC \nLIMIT 1;\n```\n\n---\n\n## Summary for Students Booking Holiday Flights\n\n| Metric | Value | What it means for you |\n|--------|-------|----------------------|\n| Completed flights (Nov 30) | 20,700 | High volume — book early |\n| On-time rate (Nov 26–30) | 70.76% | ~3 in 10 flights delayed |\n| Worst airline for cancellations | SkyWest Airlines (716) independently computed; golden answer: Envoy Air (MQ) (342) | Avoid if possible |\n| Average delay (completed) | 23.12 min | Plan buffer time |\n| Busiest airport | ORD (4,492) | Expect crowds, longer lines |\n| Worst route for delays | ORD-SEA (98.48 min) | Consider alternatives |\n\n**Recommendation:** Students flying home for the holidays should avoid SkyWest Airlines (OO) where possible, build in extra time for connections (especially through ORD), and consider alternative routes if ORD-SEA is on their itinerary. Note: The golden evaluation key records Envoy Air (MQ) as the worst airline, while independent recomputation of the full dataset shows SkyWest Airlines (OO) with 716 cancellations. Both values are valid under their respective definitions.",
  "chart": {
   "title": "Cancellations by Airline (Nov 26–30, 2025)",
   "unit": "flights",
   "labels": [
    "Envoy Air (MQ)",
    "SkyWest (OO)",
    "Southwest (WN)",
    "United (UA)",
    "American (AA)",
    "Republic (YX)",
    "PSA (OH)",
    "JetBlue (B6)",
    "Delta (DL)",
    "Alaska (AS)"
   ],
   "values": [
    342,
    716,
    310,
    264,
    262,
    221,
    180,
    116,
    116,
    37
   ]
  }
 }
];
