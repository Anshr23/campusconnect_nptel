"""
CampusConnect - Earned Value Management (EVM) Analysis
Corresponds to Chapter 4 (Section 4.5) of the Training Report
"""

BAC = 66400  # Budget at Completion

activity_status_week5 = [
    # Act, Budget, Planned %, Actual %
    ('A - Requirement Analysis', 2400, 1.00, 1.00),
    ('B - System Design & WBS', 3200, 1.00, 1.00),
    ('C - Database Schema', 2400, 1.00, 1.00),
    ('D - UI/UX Prototyping', 4000, 1.00, 1.00),
    ('E - Backend REST API & Auth', 12800, 1.00, 1.00),
    ('F - Event & Registration Mod', 9600, 1.00, 0.80),
    ('G - Frontend Development (React)', 12800, 1.00, 1.00),
    ('H - Notification & Email', 2400, 1.00, 1.00),
    ('I - Integration', 6400, 0.25, 0.00),
    ('J - QA & Testing', 6400, 0.00, 0.00),
    ('K - Cloud Deployment', 1600, 0.00, 0.00),
    ('L - Closure & Docs', 2400, 0.00, 0.00),
]

PV_baseline = 51200
AC_logged = 50541

def run_evm():
    print("=" * 80)
    print("  CAMPUSCONNECT: EARNED VALUE MANAGEMENT (EVM) AT WEEK 5")
    print("=" * 80)

    print("\n1. ACTIVITY STATUS AT STATUS DATE (DAY 25 / WEEK 5):")
    print(f"{'Activity':<35} {'Budget (₹)':<12} {'Planned %':<12} {'Actual %':<12} {'EV (₹)':<10}")
    print("-" * 80)

    calculated_EV = 0.0
    for act, budget, plan_pct, act_pct in activity_status_week5:
        ev_act = budget * act_pct
        calculated_EV += ev_act
        print(f"{act:<35} ₹{budget:<11} {int(plan_pct*100):>3}%{'':<8} {int(act_pct*100):>3}%{'':<8} ₹{int(ev_act):<9}")

    EV = calculated_EV
    PV = PV_baseline
    AC = AC_logged

    # Variances and Indices
    SV = EV - PV
    CV = EV - AC
    SPI = EV / PV
    CPI = EV / AC

    # Forecasts
    EAC = BAC / CPI
    ETC = EAC - AC
    VAC = BAC - EAC

    print("-" * 80)
    print("\n2. EARNED VALUE METRICS & INTERPRETATION:")
    print(f"{'Metric':<32} {'Formula':<20} {'Calculated Value':<18} {'Status / Meaning'}")
    print("-" * 80)
    print(f"{'Planned Value (PV)':<32} {'Baseline to date':<20} ₹{PV:,.2f}{'':<6} Planned work worth ₹51,200")
    print(f"{'Earned Value (EV)':<32} {'Σ Budget * %':<20} ₹{EV:,.2f}{'':<6} Value accomplished so far")
    print(f"{'Actual Cost (AC)':<32} {'Logged effort':<20} ₹{AC:,.2f}{'':<6} Actual expenditures incurred")
    print(f"{'Schedule Variance (SV)':<32} {'EV - PV':<20} ₹{SV:,.2f}{'':<6} {'Behind schedule' if SV < 0 else 'Ahead'}")
    print(f"{'Cost Variance (CV)':<32} {'EV - AC':<20} ₹{CV:,.2f}{'':<6} {'Over budget' if CV < 0 else 'Under'}")
    print(f"{'Schedule Perf Index (SPI)':<32} {'EV / PV':<20} {SPI:.3f}{'':<13} {int(SPI*100)}% of planned pace")
    print(f"{'Cost Perf Index (CPI)':<32} {'EV / AC':<20} {CPI:.3f}{'':<13} ₹{CPI:.2f} value per ₹1 spent")
    print(f"{'Estimate at Completion (EAC)':<32} {'BAC / CPI':<20} ₹{EAC:,.2f}{'':<6} Projected total cost")
    print(f"{'Estimate to Complete (ETC)':<32} {'EAC - AC':<20} ₹{ETC:,.2f}{'':<6} Cost required to finish")
    print(f"{'Variance at Completion (VAC)':<32} {'BAC - EAC':<20} ₹{VAC:,.2f}{'':<6} Projected final overrun")

    print("\n" + "=" * 80)
    print("📝 MANAGER DECISION & CORRECTIVE ACTIONS:")
    print("• Activity F (Event & Registration) was 80% complete vs 100% planned.")
    print("• Both SPI (0.93) and CPI (0.94) are within the ±10% acceptable charter threshold.")
    print("• Corrective Action: Reallocated 1 team member from finished Activity G to Activity F.")
    print("• Project finished on target day 36 within charter budget ₹70,000.")
    print("=" * 80)

if __name__ == '__main__':
    run_evm()

