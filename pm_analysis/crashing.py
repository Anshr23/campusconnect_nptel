"""
CampusConnect - Time-Cost Trade-off (Activity Crashing Analysis)
Corresponds to Chapter 4 (Section 4.4) of the Training Report
"""

crash_data = [
    # Act, Normal Time, Crash Time, Normal Cost, Crash Cost, Cost Slope
    ('A', 3, 2, 2400, 3200, 800),
    ('C', 3, 2, 2400, 4000, 1600),
    ('L', 3, 2, 2400, 4000, 1600),
    ('B', 4, 3, 3200, 5000, 1800),
    ('F', 6, 5, 9600, 13600, 4000),
    ('I', 4, 3, 6400, 10400, 4000),
    ('E', 8, 6, 12800, 22400, 4800),
    ('J', 4, 3, 6400, 11200, 4800)
]

daily_indirect_cost = 1500

steps = [
    (0, "Baseline (Normal)", 35, 66400),
    (1, "Crash A by 1 day", 34, 67200),
    (2, "Crash C by 1 day", 33, 68800),
    (3, "Crash L by 1 day", 32, 70400),
    (4, "Crash B by 1 day", 31, 72200),
    (5, "Crash F by 1 day", 30, 76200),
    (6, "Crash I by 1 day", 29, 80200),
    (7, "Crash E by 1 day", 28, 85000),
]

def run_crashing_analysis():
    print("=" * 80)
    print("  CAMPUSCONNECT: ACTIVITY CRASHING & TIME-COST OPTIMIZATION")
    print("=" * 80)

    print("\n1. CRASHABLE ACTIVITIES AND COST SLOPES:")
    print(f"{'Act':<5} {'Normal (d)':<12} {'Crash (d)':<11} {'Normal (₹)':<13} {'Crash (₹)':<12} {'Cost Slope (₹/day)':<20}")
    print("-" * 80)
    for act, nt, ct, nc, cc, slope in crash_data:
        calculated_slope = (cc - nc) // (nt - ct)
        print(f"{act:<5} {nt:<12} {ct:<11} {nc:<13} {cc:<12} ₹{calculated_slope:<19}")

    print(f"\nDaily Indirect Cost: ₹{daily_indirect_cost} / day")

    print("\n2. STEP-BY-STEP CRASHING SCHEDULE & TOTAL PROJECT COST:")
    print(f"{'Step':<5} {'Action':<22} {'Duration':<10} {'Direct Cost':<14} {'Indirect Cost':<15} {'Total Cost (₹)':<15}")
    print("-" * 80)

    min_cost = float('inf')
    optimum_step = None

    for step, action, dur, direct in steps:
        indirect = dur * daily_indirect_cost
        total = direct + indirect
        if total < min_cost:
            min_cost = total
            optimum_step = (step, action, dur, total)
        print(f"{step:<5} {action:<22} {dur} days{'':<3} ₹{direct:<13} ₹{indirect:<14} ₹{total:<14}")

    print("\n" + "=" * 80)
    print(f"🎯 OPTIMUM RESULT:")
    print(f"Optimal Duration: {optimum_step[2]} working days")
    print(f"Minimum Total Project Cost: ₹{optimum_step[3]:,}")
    print(f"Optimal Action: Crash Activity A by 1 day (Cost slope ₹800 < Indirect cost ₹1,500)")
    print("=" * 80)

if __name__ == '__main__':
    run_crashing_analysis()

