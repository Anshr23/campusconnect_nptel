"""
CampusConnect - PERT & CPM Network Scheduling Analysis
Corresponds to Chapter 3 (Sections 3.5 - 3.7) of the Training Report
"""

import math

activities = {
    'A': {'name': 'Requirement analysis & feasibility study', 'pred': [], 'a': 2, 'm': 3, 'b': 4, 'team': 1},
    'B': {'name': 'System design & WBS finalisation', 'pred': ['A'], 'a': 3, 'm': 4, 'b': 5, 'team': 1},
    'C': {'name': 'Database schema design', 'pred': ['B'], 'a': 2, 'm': 3, 'b': 4, 'team': 1},
    'D': {'name': 'UI/UX wireframes & prototyping', 'pred': ['B'], 'a': 3, 'm': 5, 'b': 7, 'team': 1},
    'E': {'name': 'Backend REST API & authentication', 'pred': ['C'], 'a': 6, 'm': 8, 'b': 10, 'team': 2},
    'F': {'name': 'Event & registration module', 'pred': ['E'], 'a': 4, 'm': 6, 'b': 8, 'team': 2},
    'G': {'name': 'Frontend development (React)', 'pred': ['D'], 'a': 6, 'm': 8, 'b': 10, 'team': 2},
    'H': {'name': 'Notification & e-mail service', 'pred': ['E'], 'a': 2, 'm': 3, 'b': 4, 'team': 1},
    'I': {'name': 'Frontend-backend integration', 'pred': ['F', 'G', 'H'], 'a': 3, 'm': 4, 'b': 5, 'team': 2},
    'J': {'name': 'System testing & QA', 'pred': ['I'], 'a': 3, 'm': 4, 'b': 5, 'team': 2},
    'K': {'name': 'Cloud deployment', 'pred': ['J'], 'a': 1, 'm': 2, 'b': 3, 'team': 1},
    'L': {'name': 'Documentation & project closure', 'pred': ['J'], 'a': 2, 'm': 3, 'b': 4, 'team': 1},
}

def normal_cdf(z):
    return (1.0 + math.erf(z / math.sqrt(2.0))) / 2.0

def run_analysis():
    print("=" * 70)
    print("  CAMPUSCONNECT: PERT & CPM NETWORK SCHEDULING ANALYSIS")
    print("=" * 70)

    # 1. PERT Expected Time & Variance
    print("\n1. THREE-POINT ESTIMATES AND PERT EXPECTED TIMES:")
    print(f"{'Act':<4} {'Description':<38} {'a':<3} {'m':<3} {'b':<3} {'te':<5} {'Var (σ²)':<8}")
    print("-" * 70)
    for code, d in activities.items():
        te = (d['a'] + 4 * d['m'] + d['b']) / 6.0
        var = ((d['b'] - d['a']) / 6.0) ** 2
        d['te'] = round(te, 2)
        d['dur'] = int(round(te))
        d['var'] = round(var, 3)
        print(f"{code:<4} {d['name'][:36]:<38} {d['a']:<3} {d['m']:<3} {d['b']:<3} {d['te']:<5.2f} {d['var']:<8.3f}")

    # 2. Forward Pass (ES & EF)
    for code, d in activities.items():
        if not d['pred']:
            d['ES'] = 0
        else:
            d['ES'] = max(activities[p]['EF'] for p in d['pred'])
        d['EF'] = d['ES'] + d['dur']

    # 3. Backward Pass (LS & LF)
    all_codes = list(activities.keys())
    project_duration = max(d['EF'] for d in activities.values())

    # Successors mapping
    successors = {code: [] for code in all_codes}
    for code, d in activities.items():
        for p in d['pred']:
            successors[p].append(code)

    for code in reversed(all_codes):
        d = activities[code]
        if not successors[code]:
            d['LF'] = project_duration
        else:
            d['LF'] = min(activities[s]['LS'] for s in successors[code])
        d['LS'] = d['LF'] - d['dur']
        d['TF'] = d['LS'] - d['ES']
        d['is_critical'] = (d['TF'] == 0)

    print("\n2. CPM FORWARD AND BACKWARD PASS RESULTS:")
    print(f"{'Act':<4} {'Duration':<9} {'ES':<5} {'EF':<5} {'LS':<5} {'LF':<5} {'Total Float':<12} {'Critical?':<10}")
    print("-" * 70)
    for code, d in activities.items():
        crit_str = "YES (Critical)" if d['is_critical'] else "No"
        print(f"{code:<4} {d['dur']:<9} {d['ES']:<5} {d['EF']:<5} {d['LS']:<5} {d['LF']:<5} {d['TF']:<12} {crit_str:<10}")

    critical_path = [code for code, d in activities.items() if d['is_critical']]
    print(f"\nCRITICAL PATH: {' -> '.join(critical_path)}")
    print(f"EXPECTED DURATION: {project_duration} working days")

    # 4. PERT Variance and Probability Analysis
    critical_var = sum(activities[code]['var'] for code in critical_path)
    critical_std = math.sqrt(critical_var)
    print(f"CRITICAL PATH VARIANCE (Σσ²): {critical_var:.3f}")
    print(f"STANDARD DEVIATION (σ): {critical_std:.3f} days")

    print("\n3. COMPLETION PROBABILITY BY DEADLINE:")
    print(f"{'Target Deadline (T)':<22} {'Z-Score':<12} {'Probability P(Z <= z)':<22}")
    print("-" * 60)
    for target in [35, 36, 37, 38]:
        z = (target - project_duration) / critical_std
        prob = normal_cdf(z) * 100.0
        print(f"{target} working days{'':<7} {z:<12.2f} {prob:.1f}%")

if __name__ == '__main__':
    run_analysis()

