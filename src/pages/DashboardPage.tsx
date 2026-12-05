import { useEffect, useState } from "react";
import {
  ArrowRight,
  BarChart3,
  CircleDot,
  Command,
  DatabaseZap,
  Gauge,
  Layers3,
  Target,
  TrendingUp,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { PageCtaBanner } from "@/components/PageCtaBanner";
import { PageHero } from "@/components/PageHero";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

type WorkspaceTab =
  "Overview" | "Models" | "Pipelines" | "Analytics" | "Automations" | "Compliance";
type Timeframe = "Last 7 days" | "Last 30 days" | "Last 90 days";

interface DeploymentRow {
  name: string;
  platform: string;
  status: "Production" | "In progress" | "Active";
  performance: string;
  initials: string;
  category: WorkspaceTab;
}

const deploymentRows: DeploymentRow[] = [
  {
    name: "Enterprise Copilot v2.4",
    platform: "GCP Vertex",
    status: "Production",
    performance: "99.8% Uptime",
    initials: "EC",
    category: "Models",
  },
  {
    name: "Workflow Agent Pro",
    platform: "AWS Bedrock",
    status: "In progress",
    performance: "94ms Latency",
    initials: "WA",
    category: "Automations",
  },
  {
    name: "Document Parser ML",
    platform: "Azure AI",
    status: "Production",
    performance: "99.2% Accuracy",
    initials: "DP",
    category: "Pipelines",
  },
  {
    name: "Anomaly Detector",
    platform: "Self-hosted",
    status: "Active",
    performance: "Real-time",
    initials: "AD",
    category: "Compliance",
  },
  {
    name: "Lead Scoring Ranker",
    platform: "GCP Vertex",
    status: "Production",
    performance: "10× Throughput",
    initials: "LS",
    category: "Analytics",
  },
];

const timeframeStats: Record<
  Timeframe,
  {
    agents: string;
    workflows: string;
    automationRate: string;
    costSaved: string;
    totalTasks: string;
    funnel: Array<{ label: string; count: string; width: string }>;
  }
> = {
  "Last 7 days": {
    agents: "3,410",
    workflows: "21,940",
    automationRate: "84.1%",
    costSaved: "₹12.8L",
    totalTasks: "21.9k",
    funnel: [
      { label: "Data Ingestion", count: "3,410", width: "100%" },
      { label: "Validation & Cleanse", count: "2,620", width: "77%" },
      { label: "Model Inference", count: "1,890", width: "55%" },
      { label: "Automated Action", count: "1,540", width: "45%" },
    ],
  },
  "Last 30 days": {
    agents: "12,840",
    workflows: "84,260",
    automationRate: "82.8%",
    costSaved: "₹48.6L",
    totalTasks: "84.2k",
    funnel: [
      { label: "Data Ingestion", count: "12,840", width: "100%" },
      { label: "Validation & Cleanse", count: "8,426", width: "66%" },
      { label: "Model Inference", count: "5,194", width: "40%" },
      { label: "Automated Action", count: "4,211", width: "33%" },
    ],
  },
  "Last 90 days": {
    agents: "38,920",
    workflows: "249,800",
    automationRate: "85.4%",
    costSaved: "₹1.42Cr",
    totalTasks: "249.8k",
    funnel: [
      { label: "Data Ingestion", count: "38,920", width: "100%" },
      { label: "Validation & Cleanse", count: "29,190", width: "75%" },
      { label: "Model Inference", count: "20,410", width: "52%" },
      { label: "Automated Action", count: "16,830", width: "43%" },
    ],
  },
};

const sidebarItems: Array<{
  tab: WorkspaceTab;
  icon: LucideIcon;
  group: "WORKSPACE" | "GOVERNANCE";
  badge?: string;
}> = [
  { tab: "Overview", icon: Gauge, group: "WORKSPACE" },
  { tab: "Models", icon: CircleDot, group: "WORKSPACE", badge: "24" },
  { tab: "Pipelines", icon: Layers3, group: "WORKSPACE" },
  { tab: "Analytics", icon: BarChart3, group: "WORKSPACE" },
  { tab: "Automations", icon: Workflow, group: "GOVERNANCE" },
  { tab: "Compliance", icon: Command, group: "GOVERNANCE" },
];

export default function DashboardPage() {
  useEffect(() => {
    document.title = "Command Center — Production AI Telemetry | LeadSphere AI";
  }, []);

  const [activeTab, setActiveTab] = useState<WorkspaceTab>("Overview");
  const [timeframe, setTimeframe] = useState<Timeframe>("Last 30 days");

  const stats = timeframeStats[timeframe];
  const visibleRows =
    activeTab === "Overview"
      ? deploymentRows.slice(0, 4)
      : deploymentRows.filter((row) => row.category === activeTab);

  const metricCards = [
    { label: "Active AI Agents", value: stats.agents, growth: "+18.6%", Icon: CircleDot },
    { label: "Workflows Processed", value: stats.workflows, growth: "+24.4%", Icon: Target },
    { label: "Automation Rate", value: stats.automationRate, growth: "+14.2%", Icon: TrendingUp },
    { label: "Cost Saved", value: stats.costSaved, growth: "+34.8%", Icon: DatabaseZap },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader activeId="dashboard" />

      <main className="pt-28 pb-24">
        <PageHero
          badge="04 / THE COMMAND CENTER • LIVE TELEMETRY"
          title="Clarity at Every"
          accent="Stage of Transformation."
          description="Inspect how LeadSphere unifies model inference telemetry, workflow throughput, pipeline health, and governance compliance in one interactive control plane."
        />

        <section className="container">
          <div className="dashboard-shell">
            <div className="dashboard-app">
              <aside className="dashboard-sidebar">
                <div className="dashboard-brand">
                  <span className="mini-mark">◉</span> leadsphere
                  <span className="mini-brand-dot">.ai</span>
                </div>

                <div className="sidebar-group-label">WORKSPACE</div>
                {sidebarItems
                  .filter((item) => item.group === "WORKSPACE")
                  .map(({ tab, icon: Icon, badge }) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      className={`sidebar-item w-full text-left cursor-pointer ${
                        activeTab === tab ? "sidebar-item-active" : "hover:bg-accent/50"
                      }`}
                    >
                      <Icon size={15} />
                      {tab}
                      {badge && <span>{badge}</span>}
                    </button>
                  ))}

                <div className="sidebar-separator" />
                <div className="sidebar-group-label">GOVERNANCE</div>
                {sidebarItems
                  .filter((item) => item.group === "GOVERNANCE")
                  .map(({ tab, icon: Icon }) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      className={`sidebar-item w-full text-left cursor-pointer ${
                        activeTab === tab ? "sidebar-item-active" : "hover:bg-accent/50"
                      }`}
                    >
                      <Icon size={15} />
                      {tab}
                    </button>
                  ))}

                <div className="sidebar-profile">
                  <span className="profile-avatar">LS</span>
                  <span>
                    LeadSphere Admin
                    <small>Platform Lead</small>
                  </span>
                </div>
              </aside>

              <div className="dashboard-main">
                <div className="dash-topbar">
                  <span>
                    {activeTab} <span className="dash-breadcrumb">/ Production Ops</span>
                  </span>
                  <span className="dash-top-right">
                    <span className="dash-live">
                      <span className="status-dot" /> Live telemetry
                    </span>
                    <span className="dash-avatar">LS</span>
                  </span>
                </div>

                <div className="dash-content">
                  <div className="dash-welcome flex-wrap gap-3">
                    <div>
                      <span>PRODUCTION TELEMETRY VIEW</span>
                      <h3>
                        {activeTab} Workspace <span>✳</span>
                      </h3>
                      <p>
                        Real-time snapshot across deployed agents, pipelines, and governance checks.
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 flex-wrap">
                      {(["Last 7 days", "Last 30 days", "Last 90 days"] as const).map((period) => (
                        <button
                          key={period}
                          type="button"
                          onClick={() => setTimeframe(period)}
                          className={`dash-period cursor-pointer transition-colors ${
                            timeframe === period
                              ? "!border-primary !text-primary bg-accent/50"
                              : "hover:border-primary/40"
                          }`}
                        >
                          {period}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="dash-metrics">
                    {metricCards.map(({ label, value, growth, Icon }) => (
                      <div className="dash-metric" key={label}>
                        <div className="metric-top">
                          <span>{label}</span>
                          <Icon size={15} />
                        </div>
                        <strong>{value}</strong>
                        <small>
                          <span>{growth}</span> vs. prior period
                        </small>
                      </div>
                    ))}
                  </div>

                  <div className="dash-charts">
                    <div className="dash-chart-card conversion-chart">
                      <div className="chart-header">
                        <div>
                          <h4>Model throughput</h4>
                          <span>Inference requests over {timeframe.toLowerCase()}</span>
                        </div>
                        <span className="chart-menu">•••</span>
                      </div>
                      <div className="chart-plot">
                        <div className="chart-y">
                          <span>100k</span>
                          <span>75k</span>
                          <span>50k</span>
                          <span>25k</span>
                          <span>0</span>
                        </div>
                        <div className="chart-canvas is-visible">
                          <div className="chart-gridlines">
                            <i />
                            <i />
                            <i />
                            <i />
                            <i />
                          </div>
                          <svg
                            viewBox="0 0 600 170"
                            preserveAspectRatio="none"
                            aria-label="Rising model throughput line chart"
                            role="img"
                          >
                            <defs>
                              <linearGradient id="dashPageChartFill" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="var(--chart-blue)" stopOpacity=".16" />
                                <stop offset="100%" stopColor="var(--chart-blue)" stopOpacity="0" />
                              </linearGradient>
                            </defs>
                            <path
                              className="chart-area"
                              d="M0 146 C30 138 50 153 74 127 S122 135 155 116 S202 120 230 93 S272 105 310 88 S349 94 385 68 S430 78 464 54 S512 61 540 30 S580 36 600 12 L600 170 L0 170Z"
                              fill="url(#dashPageChartFill)"
                            />
                            <path
                              className="chart-line"
                              d="M0 146 C30 138 50 153 74 127 S122 135 155 116 S202 120 230 93 S272 105 310 88 S349 94 385 68 S430 78 464 54 S512 61 540 30 S580 36 600 12"
                              fill="none"
                              stroke="var(--chart-blue)"
                              strokeWidth="3"
                              strokeLinecap="round"
                            />
                          </svg>
                          <div className="chart-x">
                            <span>Week 1</span>
                            <span>Week 2</span>
                            <span>Week 3</span>
                            <span>Week 4</span>
                            <span>Current</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="dash-chart-card source-chart">
                      <div className="chart-header">
                        <div>
                          <h4>Workload distribution</h4>
                          <span>Inference across services</span>
                        </div>
                        <span className="chart-menu">•••</span>
                      </div>
                      <div className="donut-wrap">
                        <div className="donut">
                          <div>
                            <strong>{stats.totalTasks}</strong>
                            <small>Total tasks</small>
                          </div>
                        </div>
                      </div>
                      <div className="donut-legend">
                        <span>
                          <i className="legend-blue" /> Copilots <b>42%</b>
                        </span>
                        <span>
                          <i className="legend-violet" /> Automation <b>28%</b>
                        </span>
                        <span>
                          <i className="legend-cyan" /> Pipelines <b>19%</b>
                        </span>
                        <span>
                          <i className="legend-pale" /> Vision <b>11%</b>
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="dash-bottom">
                    <div className="dash-table-card">
                      <div className="chart-header">
                        <div>
                          <h4>Active deployments ({activeTab})</h4>
                          <span>Production cluster status</span>
                        </div>
                        {activeTab !== "Overview" && (
                          <button
                            type="button"
                            onClick={() => setActiveTab("Overview")}
                            className="table-view cursor-pointer"
                          >
                            View all <ArrowRight size={12} />
                          </button>
                        )}
                      </div>
                      <div className="table-scroll">
                        <table>
                          <thead>
                            <tr>
                              <th>SYSTEM</th>
                              <th>PLATFORM</th>
                              <th>STATUS</th>
                              <th>PERFORMANCE</th>
                            </tr>
                          </thead>
                          <tbody>
                            {visibleRows.map((row) => (
                              <tr key={row.name}>
                                <td>
                                  <span className="table-name">
                                    <span className="table-avatar">{row.initials}</span>
                                    <span>
                                      {row.name}
                                      <small>{row.platform}</small>
                                    </span>
                                  </span>
                                </td>
                                <td>{row.platform}</td>
                                <td>
                                  <span
                                    className={`status-pill ${
                                      row.status === "Production"
                                        ? "status-qualified"
                                        : row.status === "Active"
                                          ? "status-new"
                                          : "status-progress"
                                    }`}
                                  >
                                    {row.status}
                                  </span>
                                </td>
                                <td className="table-value">{row.performance}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    <div className="dash-funnel is-visible">
                      <div className="chart-header">
                        <div>
                          <h4>Pipeline execution</h4>
                          <span>From data ingest to production output</span>
                        </div>
                      </div>
                      {stats.funnel.map((stage, i) => (
                        <div className="funnel-row" key={stage.label}>
                          <div>
                            <span>{stage.label}</span>
                            <b>{stage.count}</b>
                          </div>
                          <div className="funnel-track">
                            <span
                              className={`funnel-fill funnel-${i}`}
                              style={{ width: stage.width }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <p className="dashboard-note">
            Illustrative command center telemetry · Interactive production demonstration
          </p>
        </section>

        <PageCtaBanner
          eyebrow="OBSERVABILITY BUILT IN"
          title="Deploy AI With Real-Time Visibility"
          description="Every LeadSphere deployment ships with structured telemetry, latency alerts, and cost tracking configured in your own cloud."
          primaryLabel="Request Live Walkthrough"
          secondaryLabel="View Measured Results"
          secondaryTo="/results"
        />
      </main>

      <SiteFooter />
    </div>
  );
}
