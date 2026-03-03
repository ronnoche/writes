---
title: "Rule of Thumb: Model Data Table"
slug: "rule-of-thumb-model-data-table"
date: "2024-01-24"
tags: ["Technology", "Learning"]
excerpt: "A practical rule for deciding when a business concept needs a database table."
---

I was building my side project called "Moneyger" and trying to figure out how to model the data. I got stuck on one decision:
**"When do we need to create a table? Or when do we need to create an enum?"**

I came up with a solid rule of thumb when designing data models in Rails, or any app:  
**If a business concept needs CRUD, it likely needs a data table.**

This principle works well in most cases, especially when you are deciding whether a feature requires a dedicated database table.  
Like any rule of thumb, there are exceptions and nuances worth understanding.

## Why This Rule Works (Most of the Time)

If you need to do any of the following, you probably need a table:

- **Create:** Users create instances of something, for example goals or transactions.
- **Read:** You need to display this concept somewhere, for example "Show all bucket targets."
- **Update:** Users need to modify this thing, for example adjust a goal amount.
- **Delete:** Users may remove or cancel this thing, for example remove a funding entry.

## When CRUD != Data Table

There are situations where something feels like CRUD but does not need a table.

### 1. Non-Persistent or Computed Concepts

These are values derived from other data and recalculated on the fly:

- **Monthly Savings Progress:** Computed from funds vs. targets (No table).
- **Current Budget Status:** Derived from balances and contributions (No table).
- **Suggested Monthly Contribution:** Calculated based on goals (No table).

### 2. Configuration-Like Concepts (Fixed Values)

These are options the user selects, but they do not change over time:

- **Cadence Options:** Weekly, Monthly, Yearly (Use enum).
- **Interval Units:** Day, Week, Month, Year (Use enum).

## A Simple Decision Framework

When in doubt, ask these three questions:

- **Will the user create, update, or delete this?**  
  -> **Yes = Table** / **No = Enum, Config, or Calculation**
- **Does this need to persist between sessions?**  
  -> **Yes = Table** / **No = Computed on the fly**
- **Could this change over time, or is it fixed?**  
  -> **Change = Table** / **Fixed = Enum, Constant**

## Applying This to Moneyger App (Example)

| Business Concept | Needs a Table? | Reason |
| --- | --- | --- |
| Bucket List (Goal's Name) | Yes | Users create, edit, and delete goals. |
| Bucket Target (Savings Goal) | Yes | Users define and adjust targets. |
| Bucket Fund (Assigned Money) | Yes | Tracks user contributions. |
| Cadence (for example Weekly, Monthly) | No | Enum, fixed set of options. |
| Current Available Balance | No | Derived from account plus funds. |

## Final Rule of Thumb (Refined)

**If a business concept involves user-driven creation, editing, or deletion, it likely needs a data table.**  
If it is _derived, fixed, or calculated_, it probably does not.

Use this as a guiding principle in your Rails models or any application architecture.

---

_P.S. Modeling data is a skill you refine over time. Keep asking questions, and you will develop better instincts._
