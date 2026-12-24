// Systems shown in the interactive map. Every claim here comes from the work
// already listed on the site; nothing is invented.

export const systems = [
  {
    id: "gateway",
    label: "API gateway",
    kicker: "Super.Money, 2025–26",
    blurb: "One edge in front of every service. Requests enter once, get authenticated, limited and routed, and never touch a service they should not.",
    stages: [
      {
        id: "gw-edge",
        name: "Edge",
        sub: "Kong",
        note: "Every request enters here instead of reaching a service directly. The gateway replaced a legacy service and became the single place traffic is shaped.",
        metric: { value: "15K", label: "requests per second" },
        tags: ["Kong", "Java"]
      },
      {
        id: "gw-auth",
        name: "Auth",
        sub: "login flows",
        note: "Login and authentication for web onboarding, built as gateway capabilities rather than reimplemented in each service.",
        metric: { value: "50K", label: "users onboarded a month" },
        tags: ["Auth", "Onboarding"]
      },
      {
        id: "gw-limit",
        name: "Rate limit",
        sub: "per caller",
        note: "Limits enforced at the edge, so a single noisy client is stopped before it reaches the services behind it.",
        metric: { value: "edge", label: "limits, not per service" },
        tags: ["Rate limiting"]
      },
      {
        id: "gw-security",
        name: "Security",
        sub: "headers, policy",
        note: "Security headers and policy applied once, for every route, instead of drifting service by service.",
        metric: { value: "once", label: "policy for every route" },
        tags: ["Security"]
      },
      {
        id: "gw-services",
        name: "Services",
        sub: "Java",
        note: "The Java services behind the gateway. Migrating off the legacy service was the point of the work: same traffic, one door.",
        metric: { value: "15K", label: "rps after migration" },
        tags: ["Java", "Microservices"]
      }
    ]
  },
  {
    id: "fraud",
    label: "Fraud pipeline",
    kicker: "Super.Money, 2025–26",
    blurb: "UPI payments scored as they happen, not after the fact. Built as a platform so other teams could bring their own use cases instead of rebuilding the plumbing.",
    stages: [
      {
        id: "fr-event",
        name: "Event",
        sub: "UPI payment",
        note: "A payment event enters the stream the moment it happens. Nothing is batched and nothing waits for a nightly job.",
        metric: { value: "2.1K", label: "events per second" },
        tags: ["Streaming"]
      },
      {
        id: "fr-flink",
        name: "Flink",
        sub: "scoring",
        note: "Flink evaluates each event as it arrives, so the decision is available while the payment is still in flight.",
        metric: { value: "~2,100", label: "events scored per second" },
        tags: ["Flink", "Java"]
      },
      {
        id: "fr-feast",
        name: "Feast",
        sub: "features",
        note: "Feast serves the features the model needs at request time, so scoring reads from a feature store rather than a slow lookup path.",
        metric: { value: "online", label: "feature serving" },
        tags: ["Feast"]
      },
      {
        id: "fr-decision",
        name: "Decision",
        sub: "score back",
        note: "The score goes back to the caller. The pipeline was built to be reused: other teams onboard their own fraud use cases on the same plumbing.",
        metric: { value: "shared", label: "platform for other teams" },
        tags: ["Platform"]
      }
    ]
  }
];

// Long-form cases. Facts and figures are the ones already on the site.
export const cases = [
  {
    id: "case-kong",
    num: "01",
    kicker: "Gateway",
    title: "Putting every request through one door",
    summary: "A Kong gateway that replaced a legacy service, took the traffic to ~15K requests a second, and gave auth, security and rate limiting a single home.",
    blocks: [
      {
        h: "Why a gateway",
        p: "Auth, limits and headers are the three things every service needs and every service gets wrong in its own way. A gateway makes them one decision in one place, which is why the migration was worth the disruption."
      },
      {
        h: "What I built",
        p: "Kong as the single edge, migrated off the legacy service, with auth, security headers and rate limiting implemented as gateway capabilities. Login and authentication flows for web onboarding were built into the same layer."
      },
      {
        h: "What it changed",
        p: "Traffic now scales at the edge instead of inside every service: ~15K requests a second, with 50K users a month onboarded through the web auth flows that sit on the gateway."
      }
    ],
    figures: [
      { value: "15K", label: "req/sec" },
      { value: "50K", label: "onboarded monthly" }
    ],
    stack: ["Java", "Kong", "Rate limiting", "Auth"],
    link: "#system-gateway"
  },
  {
    id: "case-fraud",
    num: "02",
    kicker: "Streaming",
    title: "Scoring UPI fraud while the payment is still moving",
    summary: "A Flink and Feast pipeline that scores payments in flight at ~2,100 events a second, built so other teams could onboard their own cases.",
    blocks: [
      {
        h: "Why streaming",
        p: "A fraud check that runs after the payment settles is a report, not a control. The useful moment is the payment itself, which means the score has to be produced in the stream."
      },
      {
        h: "What I built",
        p: "A streaming pipeline on Flink and Feast: events scored as they arrive, features served at request time, results returned to the caller. The plumbing was made reusable on purpose, so a new use case is a new pipeline on shared infrastructure, not a new system."
      },
      {
        h: "What it changed",
        p: "~2,100 events a second scored in flight, and one platform other teams can build on instead of duplicating."
      }
    ],
    figures: [
      { value: "2.1K", label: "events/sec" },
      { value: "reusable", label: "other teams build on it" }
    ],
    stack: ["Flink", "Feast", "Java", "Streaming"],
    link: "#system-fraud"
  },
  {
    id: "case-bankstack",
    num: "03",
    kicker: "Platform",
    title: "A fee module that holds 4B transactions a month",
    summary: "Multi-tenant fees, async repayments, and a loan-against-securities product taken from nothing to foreclosure.",
    blocks: [
      {
        h: "The shape of it",
        p: "Bankstack serves 10M+ users across credit cards, BNPL and term loans. Fees are the part every product touches: multi-tenant, high volume, and expensive to get wrong."
      },
      {
        h: "What I built",
        p: "The multi-tenant fee module processing 4B+ transactions a month, async repayment processing on CRON, Databricks and SQS, and loan against securities from 0 to 1: create loan, foreclosure, interest accrual."
      },
      {
        h: "What it changed",
        p: "One fee engine behind several products, repayments that run asynchronously instead of blocking, and a new lending product shipped end to end. Tuning CPU, memory and JAVA_OPTS across services cut AWS ECS spend by 31%."
      }
    ],
    figures: [
      { value: "4B+", label: "txns a month" },
      { value: "31%", label: "ECS cost cut" }
    ],
    stack: ["Java", "Databricks", "AWS SQS", "DynamoDB"],
    link: "#experience"
  }
];
