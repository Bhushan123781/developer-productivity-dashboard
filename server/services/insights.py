def generate_insights(metrics):
    """Rule-based insight engine."""
    insights = []
    m = metrics

    lead_time = m.get("leadTime", 0)
    cycle_time = m.get("cycleTime", 0)
    bug_rate = m.get("bugRate", 0)
    deploy_freq = m.get("deploymentFrequency", 0)
    pr_throughput = m.get("prThroughput", 0)

    # Lead time insights
    if lead_time > 14:
        insights.append("🚨 Critical: Lead time exceeds 2 weeks — deployment pipeline has severe bottlenecks.")
    elif lead_time > 7:
        insights.append("⚠️ Slow deployment cycle detected. Lead time above 7 days suggests pipeline delays.")
    elif lead_time <= 3 and lead_time > 0:
        insights.append("✅ Excellent lead time! PRs are reaching production quickly.")

    # Cycle time insights
    if cycle_time > 10:
        insights.append("⚠️ High cycle time indicates issues are taking too long to complete — consider breaking down work.")
    elif cycle_time > 5:
        insights.append("📊 Cycle time is moderate. There may be blockers or context-switching slowing work.")
    elif cycle_time <= 3 and cycle_time > 0:
        insights.append("✅ Strong cycle time. Issues are being completed efficiently.")

    # Bug rate insights
    if bug_rate > 20:
        insights.append("🚨 Critical bug rate detected! Over 20% of completed issues result in production bugs.")
    elif bug_rate > 10:
        insights.append("⚠️ Elevated production bug rate. Testing coverage may need improvement.")
    elif bug_rate <= 5 and bug_rate >= 0:
        insights.append("✅ Low bug rate. Code quality and testing processes appear healthy.")

    # Deployment frequency insights
    if deploy_freq == 0:
        insights.append("🚨 No successful deployments recorded. Deployment pipeline may be blocked.")
    elif deploy_freq < 5:
        insights.append("⚠️ Low deployment frequency. Consider increasing release cadence for faster feedback loops.")
    elif deploy_freq >= 10:
        insights.append("✅ High deployment frequency indicates a mature CI/CD pipeline.")

    # PR throughput insights
    if pr_throughput == 0:
        insights.append("🚨 No merged PRs detected. Developer may be blocked on reviews or stuck on large PRs.")
    elif pr_throughput < 5:
        insights.append("⚠️ Low PR throughput. Review bottlenecks or large PR sizes may be reducing velocity.")
    elif pr_throughput >= 15:
        insights.append("✅ High PR throughput reflects strong development momentum.")

    # Cross-metric insights
    if lead_time > 7 and deploy_freq < 5:
        insights.append("🔍 Combined low deployment frequency with high lead time — consider adopting trunk-based development.")

    if bug_rate > 10 and cycle_time < 3:
        insights.append("🔍 Fast cycle time but high bug rate — speed may be sacrificing quality. Invest in automated testing.")

    if not insights:
        insights.append("📊 Insufficient data to generate meaningful insights. Ensure the workbook contains complete records.")

    return insights


def generate_recommendations(metrics):
    """Generate actionable improvement recommendations."""
    recommendations = []
    m = metrics

    lead_time = m.get("leadTime", 0)
    cycle_time = m.get("cycleTime", 0)
    bug_rate = m.get("bugRate", 0)
    deploy_freq = m.get("deploymentFrequency", 0)
    pr_throughput = m.get("prThroughput", 0)

    if lead_time > 7:
        recommendations.append("Deploy smaller batches to reduce lead time and deployment risk.")
        recommendations.append("Automate deployment pipeline stages to eliminate manual bottlenecks.")

    if cycle_time > 5:
        recommendations.append("Break down large issues into smaller, deliverable tasks (aim for <3 days per issue).")
        recommendations.append("Identify and eliminate blockers in daily standups.")

    if bug_rate > 10:
        recommendations.append("Improve unit and integration test coverage before merging PRs.")
        recommendations.append("Implement pre-production staging environments for better validation.")
        recommendations.append("Add automated regression tests to catch production-impacting bugs early.")

    if pr_throughput < 5 or lead_time > 7:
        recommendations.append("Reduce PR size — aim for PRs with fewer than 400 lines of change.")
        recommendations.append("Set SLA for code reviews (e.g., first review within 4 hours).")

    if deploy_freq < 5:
        recommendations.append("Invest in CI/CD pipeline reliability to enable more frequent, low-risk releases.")
        recommendations.append("Adopt feature flags to decouple deployment from feature release.")

    if bug_rate > 10 and cycle_time < 3:
        recommendations.append("Introduce pair programming or async code reviews for high-risk changes.")

    # Always recommend
    recommendations.append("Track these metrics weekly to identify trends and measure improvement.")

    return list(dict.fromkeys(recommendations))  # deduplicate while preserving order
