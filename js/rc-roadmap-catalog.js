window.RC_ROADMAP_CATALOG = (function(){
  function n(id, title, priority, desc, checklist, tools, url){
    return {
      id: id,
      title: title,
      priority: priority || 'core',
      desc: desc,
      overview: desc + ' Master the core concepts, hands-on patterns, and production trade-offs for ' + title + '.',
      checklist: checklist || ['Understand core concepts & terminology', 'Build a small hands-on project or lab', 'Review edge cases, security & performance'],
      tools: tools || [],
      resources: url ? [{ type: 'Docs', label: title + ' Reference', url: url }] : [{ type: 'Guide', label: 'Remote Coders Blogs', url: 'blogs.html' }]
    };
  }

  return {
    'frontend': {
      title: 'Frontend Developer',
      accent: 'Developer',
      eyebrow: 'FRONTEND DEVELOPER',
      subtitle: 'Internet · HTML · CSS · JavaScript · TypeScript · Frameworks · Testing',
      category: 'role',
      tags: ['frontend', 'web', 'javascript', 'react', 'css'],
      desc: 'Complete roadmap.sh Frontend path: Internet & browser rendering, semantic HTML, modern CSS, JavaScript ES6+, VCS, package managers, TypeScript, React/Vue/Next.js, testing, and web security.',
      phases: [
        { id: 'fe-1', num: '01', title: 'Internet & Core Web Platform', subtitle: 'How browsers work, semantic HTML, and responsive CSS.', nodes: [
          n('fe-net', 'Internet, HTTP, DNS & Browsers', 'core', 'How HTTP/HTTPS, DNS, TLS, and browser rendering engines (DOM/CSSOM) work.', ['How does the internet work?', 'HTTP/1.1, HTTP/2 & HTTPS', 'DNS, Hosting & Browsers (DOM, CSSOM, Layout, Paint)'], ['Chrome DevTools', 'curl'], 'https://developer.mozilla.org/en-US/docs/Web/Performance/How_browsers_work'),
          n('fe-html', 'HTML5, Semantics & Accessibility', 'core', 'Semantic landmarks, forms, validation, ARIA, and SEO basics.', ['Learn the basics & Semantic HTML', 'Forms and Validations', 'Accessibility (ARIA, keyboard nav, contrast) & SEO'], ['HTML5', 'Lighthouse', 'axe'], 'https://developer.mozilla.org/en-US/docs/Learn/HTML'),
          n('fe-css', 'Modern CSS & Architecture', 'core', 'Layouts (Flexbox/Grid), responsive design, CSS variables, Tailwind CSS, and BEM/CSS Modules.', ['Making Layouts (Flexbox, CSS Grid)', 'Responsive Design & Media/Container Queries', 'Tailwind CSS, CSS Modules & PostCSS'], ['CSS3', 'Tailwind CSS'], 'https://web.dev/learn/css/')
        ]},
        { id: 'fe-2', num: '02', title: 'JavaScript, Tooling & TypeScript', subtitle: 'DOM manipulation, async JS, Git, bundlers, and static typing.', nodes: [
          n('fe-js', 'JavaScript & Browser APIs', 'core', 'Syntax, DOM manipulation, Fetch API, closures, event loop, and modules.', ['Syntax, Basic Constructs & DOM Manipulation', 'Fetch API / Ajax & Event Loop', 'Hoisting, Closures, Prototypes & ESM'], ['JavaScript', 'ES2024+'], 'https://javascript.info/'),
          n('fe-vcs', 'VCS, Package Managers & Build Tools', 'core', 'Git/GitHub, npm/pnpm, Vite, ESLint, and Prettier.', ['Git & GitHub workflows', 'npm / pnpm package management', 'Module Bundlers (Vite, esbuild) & Linters (ESLint, Prettier)'], ['Git', 'pnpm', 'Vite', 'ESLint'], 'https://vite.dev/guide/'),
          n('fe-ts', 'TypeScript', 'core', 'Interfaces, union types, generics, narrowing, and strict tsconfig.', ['Type annotations & interfaces', 'Generics & utility types', 'Strict mode & Zod validation'], ['TypeScript', 'Zod'], 'https://www.typescriptlang.org/docs/')
        ]},
        { id: 'fe-3', num: '03', title: 'Frameworks, Testing & Production', subtitle: 'Component architectures, SSR, automated testing, security, and Web Vitals.', nodes: [
          n('fe-fw', 'Pick a Framework (React / Vue / Angular)', 'core', 'Components, hooks/signals, routing, state management, and SSR (Next.js/Nuxt).', ['React / Vue / Angular fundamentals', 'State Management & TanStack Query', 'SSR / SSG with Next.js or Nuxt'], ['React', 'Next.js', 'Vue'], 'https://react.dev/learn'),
          n('fe-test', 'Testing Your Apps', 'rec', 'Unit, integration, and end-to-end testing with Vitest, Testing Library, and Playwright.', ['Unit & Component Tests (Vitest / Jest)', 'Testing Library user-centric queries', 'End-to-End Tests (Playwright / Cypress)'], ['Vitest', 'Playwright'], 'https://playwright.dev/'),
          n('fe-sec-perf', 'Web Security, Auth & Performance', 'rec', 'CORS, CSP, XSS/CSRF defense, JWT/OAuth, PWAs, and Core Web Vitals.', ['CORS, Content Security Policy (CSP) & OWASP XSS/CSRF', 'Authentication Strategies (Cookies, OAuth, JWT)', 'Core Web Vitals (LCP, INP, CLS) & Lazy Loading'], ['Lighthouse', 'CSP'], 'https://web.dev/explore/learn-core-web-vitals')
        ]}
      ]
    },
    'ai-engineer': {
      title: 'AI Engineer',
      accent: 'Engineer',
      eyebrow: 'AI ENGINEER',
      subtitle: 'LLMs · APIs · Prompting · RAG · Vector DBs · Agents · Evals · Security',
      category: 'ai',
      tags: ['ai', 'llm', 'rag', 'agents', 'python'],
      desc: 'Build production AI applications: LLM APIs, prompt & context engineering, structured outputs, RAG pipelines, vector databases, AI agents, MCP, evals, and guardrails.',
      phases: [
        { id: 'aie-1', num: '01', title: 'AI Foundations & Model APIs', subtitle: 'LLMs, tokens, embeddings, and pre-trained model ecosystems.', nodes: [
          n('aie-llm', 'LLM Fundamentals & Model Ecosystem', 'core', 'Open vs closed weights, tokenization, context windows, and inference parameters.', ['Tokens, context windows & pricing', 'OpenAI, Gemini, Anthropic & Open-Weight (Llama/Qwen)', 'Temperature, top-p & streaming (SSE)'], ['OpenAI API', 'Gemini API', 'Ollama'], null),
          n('aie-prompt', 'Prompt Engineering & Structured Outputs', 'core', 'Zero/few-shot, system prompts, JSON Schema, and reasoning models.', ['System vs developer vs user messages', 'Strict JSON Schema / Pydantic outputs', 'Chain-of-Thought & prompt chaining'], ['Pydantic', 'Zod'], 'roadmaps/prompt-engineering-roadmap.html')
        ]},
        { id: 'aie-2', num: '02', title: 'RAG, Vector Databases & Agents', subtitle: 'Ground models in private data and connect external tools.', nodes: [
          n('aie-rag', 'Embeddings, Vector DBs & RAG', 'core', 'Chunking, dense/sparse hybrid search, reranking, and citations.', ['Chunking & metadata filtering', 'Vector DBs (pgvector, Qdrant, Pinecone)', 'Hybrid search (BM25 + Dense) & reranking'], ['pgvector', 'Qdrant', 'LlamaIndex'], null),
          n('aie-agents', 'Tool Calling, Agents & MCP', 'core', 'Function calling, ReAct loops, memory, and Model Context Protocol.', ['Typed function/tool definitions', 'Multi-step agent loops & state', 'Model Context Protocol (MCP) servers'], ['MCP', 'LangGraph', 'Codex'], 'roadmaps/codex-roadmap.html')
        ]},
        { id: 'aie-3', num: '03', title: 'Evals, Fine-Tuning & AI Security', subtitle: 'Measure quality, optimize cost/latency, and prevent prompt injection.', nodes: [
          n('aie-evals', 'Evals, Tracing & Observability', 'core', 'Golden datasets, LLM-as-a-Judge, latency/cost tracking, and caching.', ['Automated eval suites (Promptfoo)', 'LLM tracing (Langfuse / OpenTelemetry)', 'Semantic & prompt caching'], ['Promptfoo', 'Langfuse'], null),
          n('aie-sec', 'AI Safety, Guardrails & Fine-Tuning', 'spec', 'Prompt injection defense, PII redaction, and LoRA fine-tuning.', ['Direct & indirect prompt injection defense', 'OWASP LLM Top 10 & input/output guardrails', 'When to fine-tune (LoRA) vs RAG'], ['OWASP LLM', 'PEFT'], 'roadmaps/cybersecurity-roadmap.html')
        ]}
      ]
    },
    'ai-agents': {
      title: 'AI Agents',
      accent: 'Agents',
      eyebrow: 'AI AGENTS',
      subtitle: 'Reasoning · Tool Use · Memory · Multi-Agent · MCP · Sandboxing · Evals',
      category: 'ai',
      tags: ['ai', 'agents', 'mcp', 'llm', 'codex'],
      desc: 'Design autonomous and human-in-the-loop AI agents: planning, tool calling, short/long-term memory, multi-agent orchestration, MCP, sandboxing, and trajectory evals.',
      phases: [
        { id: 'ag-1', num: '01', title: 'Agent Core & Tool Execution', subtitle: 'ReAct loops, tool schemas, planning, and structured state.', nodes: [
          n('ag-loop', 'Agent Architectures & Planning', 'core', 'Workflows vs autonomous agents, ReAct, Plan-and-Execute, and reflection.', ['Workflows vs autonomous agent loops', 'Task decomposition & backtracking', 'Stop conditions & max-step budgets'], ['LangGraph', 'Python'], null),
          n('ag-tools', 'Tool Calling & MCP Integrations', 'core', 'Deterministic tool schemas, retries, sandboxing, and MCP servers.', ['Function calling & error recovery', 'Model Context Protocol (MCP)', 'Sandboxed code & shell execution'], ['MCP', 'Docker'], 'roadmaps/codex-roadmap.html')
        ]},
        { id: 'ag-2', num: '02', title: 'Memory, Multi-Agent & Safety', subtitle: 'Persistent state, agent handoffs, human approvals, and evals.', nodes: [
          n('ag-mem', 'Short-Term & Long-Term Memory', 'rec', 'Context compaction, episodic memory, and vector/graph state.', ['Sliding window & context summarization', 'Persistent user/workspace memory'], ['Redis', 'pgvector'], null),
          n('ag-eval-sec', 'Human-in-the-Loop, Security & Evals', 'core', 'Approval gates, prompt-injection isolation, and trajectory grading.', ['Approval gates for mutating actions', 'Trajectory & tool-call evaluation', 'Preventing indirect prompt injection'], ['Promptfoo', 'OpenTelemetry'], 'roadmaps/prompt-engineering-roadmap.html')
        ]}
      ]
    },
    'ai-data-scientist': {
      title: 'AI & Data Scientist',
      accent: 'Scientist',
      eyebrow: 'AI & DATA SCIENTIST',
      subtitle: 'Math · Statistics · Econometrics · Coding · EDA · ML · Deep Learning · MLOps',
      category: 'ai',
      tags: ['ai', 'data-science', 'python', 'ml', 'statistics'],
      desc: 'Complete AI & Data Scientist path: Mathematics, Statistics & Econometrics, Python/SQL coding, Exploratory Data Analysis, Classical ML, Deep Learning, and MLOps.',
      phases: [
        { id: 'ads-1', num: '01', title: 'Math, Statistics & Econometrics', subtitle: 'Linear algebra, calculus, probability, hypothesis testing, and regression.', nodes: [
          n('ads-math', 'Linear Algebra, Calculus & Probability', 'core', 'Matrices, eigenvalues, partial derivatives, Bayes theorem, and distributions.', ['Vectors, matrices & SVD', 'Gradients & optimization', 'Probability distributions & Bayes'], ['NumPy', 'SciPy'], 'https://seeing-theory.brown.edu/'),
          n('ads-stats', 'Statistics & Econometrics', 'core', 'Hypothesis testing, p-values, confidence intervals, A/B testing, and time series.', ['Hypothesis testing & A/B experiments', 'OLS assumptions & multicollinearity', 'Time series (ARIMA, seasonality)'], ['Statsmodels', 'SciPy'], null)
        ]},
        { id: 'ads-2', num: '02', title: 'Coding & Exploratory Data Analysis', subtitle: 'Python, SQL, data wrangling, and visualization.', nodes: [
          n('ads-code', 'Python, SQL & Data Engineering', 'core', 'Pandas, Polars, DuckDB, SQL window functions, and APIs.', ['Pandas / Polars DataFrames', 'SQL CTEs & window functions', 'Data cleaning & missing-value imputation'], ['Python', 'Polars', 'DuckDB'], 'roadmaps/python-roadmap.html'),
          n('ads-viz', 'EDA & Data Visualization', 'core', 'Distributions, correlation heatmaps, outlier detection, and storytelling.', ['Univariate & bivariate analysis', 'Matplotlib, Seaborn & Plotly dashboards'], ['Matplotlib', 'Seaborn', 'Plotly'], null)
        ]},
        { id: 'ads-3', num: '03', title: 'Applied ML, Deep Learning & MLOps', subtitle: 'Predictive modeling, PyTorch, GenAI/RAG, and deployment.', nodes: [
          n('ads-ml', 'Supervised & Unsupervised ML', 'core', 'Feature engineering, XGBoost/LightGBM, clustering, and model evaluation.', ['scikit-learn Pipelines & CV', 'XGBoost / LightGBM', 'ROC-AUC, F1 & calibration'], ['scikit-learn', 'XGBoost'], 'roadmaps/machine-learning-roadmap.html'),
          n('ads-dl', 'Deep Learning, LLMs & MLOps', 'rec', 'PyTorch, Hugging Face, RAG, MLflow tracking, and FastAPI serving.', ['PyTorch neural networks', 'LLM embeddings & RAG', 'MLflow & FastAPI deployment'], ['PyTorch', 'MLflow'], 'roadmap.html?track=mlops')
        ]}
      ]
    },
    'data-analyst': {
      title: 'Data Analyst',
      accent: 'Analyst',
      eyebrow: 'DATA ANALYST',
      subtitle: 'SQL · Spreadsheets · Python · BI Dashboards · Statistics · Storytelling',
      category: 'ai',
      tags: ['data', 'sql', 'analytics', 'bi', 'python'],
      desc: 'Transform raw business data into clean SQL models, statistical insights, and interactive BI dashboards.',
      phases: [
        { id: 'da-1', num: '01', title: 'Spreadsheets, SQL & Stats', subtitle: 'Foundational querying and quantitative reasoning.', nodes: [
          n('da-sql', 'SQL & Data Modeling', 'core', 'JOINs, aggregations, CTEs, window functions, and star schemas.', ['SELECT, JOIN, GROUP BY, HAVING', 'CTEs & window functions (ROW_NUMBER, LAG)', 'Star schema & fact/dimension tables'], ['PostgreSQL', 'DuckDB', 'BigQuery'], 'roadmap.html?track=sql'),
          n('da-excel', 'Spreadsheets & Descriptive Stats', 'core', 'Pivot tables, XLOOKUP, A/B test significance, and cohort analysis.', ['Pivot tables & dynamic arrays', 'Mean, median, percentiles & variance', 'Funnel & cohort retention analysis'], ['Excel', 'Google Sheets'], null)
        ]},
        { id: 'da-2', num: '02', title: 'BI Dashboards, Python & dbt', subtitle: 'Visual storytelling and reproducible analytics.', nodes: [
          n('da-bi', 'BI Dashboards (Power BI / Tableau / Metabase)', 'core', 'Interactive KPIs, drill-downs, DAX/calculated fields, and visual clarity.', ['Choosing the right chart type', 'Interactive filters & DAX', 'Executive storytelling'], ['Power BI', 'Tableau', 'Metabase'], null),
          n('da-py', 'Python & dbt Analytics', 'rec', 'Automate cleaning with Pandas/Polars and version SQL transforms with dbt.', ['Pandas cleaning & CSV/API ingestion', 'dbt models & data quality tests'], ['Python', 'dbt'], 'https://docs.getdbt.com/')
        ]}
      ]
    },
    'data-engineer': {
      title: 'Data Engineer',
      accent: 'Engineer',
      eyebrow: 'DATA ENGINEER',
      subtitle: 'SQL · Warehouses · Lakehouses · Spark · Kafka · Orchestration',
      category: 'ai',
      tags: ['data', 'etl', 'spark', 'kafka', 'sql'],
      desc: 'Design reliable batch and streaming data pipelines, lakehouses, and analytical warehouses at scale.',
      phases: [
        { id: 'de-1', num: '01', title: 'Storage & Batch Pipelines', subtitle: 'SQL, Python, Parquet, warehouses, and dbt.', nodes: [
          n('de-wh', 'Data Warehouses & Lakehouses', 'core', 'Columnar formats (Parquet), Iceberg/Delta, Snowflake, and BigQuery.', ['OLTP vs OLAP architectures', 'Parquet, partitioning & Z-ordering', 'dbt transformations & testing'], ['Snowflake', 'BigQuery', 'dbt', 'Apache Iceberg'], null),
          n('de-orch', 'Orchestration & Distributed Compute', 'core', 'Airflow/Dagster DAGs, Spark, and Polars/DuckDB.', ['Idempotent DAGs & backfills', 'Apache Spark / PySpark', 'Data quality contracts'], ['Airflow', 'Dagster', 'Spark'], 'https://airflow.apache.org/docs/')
        ]},
        { id: 'de-2', num: '02', title: 'Streaming & Governance', subtitle: 'Real-time event pipelines with Kafka, CDC, and Flink.', nodes: [
          n('de-stream', 'Streaming (Kafka, CDC & Flink)', 'rec', 'Event schemas, Debezium CDC, consumer groups, and stateful stream processing.', ['Kafka topics, partitions & offsets', 'Change Data Capture (CDC)', 'Schema Registry (Avro/Protobuf)'], ['Kafka', 'Flink', 'Debezium'], 'https://kafka.apache.org/documentation/')
        ]}
      ]
    },
    'mlops': {
      title: 'MLOps Engineer',
      accent: 'Engineer',
      eyebrow: 'MLOPS ENGINEER',
      subtitle: 'Reproducibility · Pipelines · Model Serving · Feature Stores · Drift Monitoring',
      category: 'ai',
      tags: ['mlops', 'ml', 'devops', 'kubernetes', 'docker'],
      desc: 'Bridge machine learning and production DevOps: reproducible training pipelines, GPU serving, and continuous monitoring.',
      phases: [
        { id: 'mlo-1', num: '01', title: 'Versioning & Training Pipelines', subtitle: 'Experiment tracking, data lineage, and orchestration.', nodes: [
          n('mlo-track', 'Experiment & Data Versioning', 'core', 'MLflow, Weights & Biases, DVC, and model registries.', ['Tracking metrics, params & artifacts', 'Dataset lineage with DVC', 'Model staging & promotion'], ['MLflow', 'DVC', 'W&B'], 'https://mlflow.org/docs/latest/index.html'),
          n('mlo-pipe', 'Training Pipelines & Feature Stores', 'rec', 'Kubeflow/Airflow/Metaflow and online/offline feature parity.', ['Automated retraining pipelines', 'Feature stores (Feast)'], ['Kubeflow', 'Feast'], null)
        ]},
        { id: 'mlo-2', num: '02', title: 'Model Serving & Monitoring', subtitle: 'Low-latency inference, GPU orchestration, and drift detection.', nodes: [
          n('mlo-serve', 'Model Serving & Inference Optimization', 'core', 'FastAPI, vLLM, Triton, ONNX, quantization, and Kubernetes.', ['REST/gRPC inference servers', 'Quantization & dynamic batching', 'Autoscaling on Kubernetes'], ['vLLM', 'Triton', 'Docker', 'Kubernetes'], 'roadmaps/devops-roadmap.html'),
          n('mlo-mon', 'Data & Concept Drift Monitoring', 'rec', 'Detecting distribution shifts, latency spikes, and silent accuracy decay.', ['Data drift vs concept drift', 'Canary rollouts & shadow deployments'], ['Evidently AI', 'Prometheus'], null)
        ]}
      ]
    },
    'django': {
      title: 'Django',
      accent: 'Roadmap',
      eyebrow: 'DJANGO DEVELOPER',
      subtitle: 'MTV · ORM · Migrations · Auth · Django REST Framework · Deployment',
      category: 'lang',
      tags: ['python', 'django', 'backend', 'web'],
      desc: 'Build secure, batteries-included web applications and APIs with Django, the ORM, DRF, Celery, and PostgreSQL.',
      phases: [
        { id: 'dj-1', num: '01', title: 'Core Django (MTV)', subtitle: 'Models, templates, views, forms, and the admin.', nodes: [
          n('dj-core', 'Projects, Apps, URLs & Views', 'core', 'Settings management, URL routing, CBVs vs FBVs, and templates.', ['Project/app structure & settings', 'Function vs Class-Based Views', 'Templates, static files & CSRF'], ['Django', 'Python'], 'https://docs.djangoproject.com/en/stable/'),
          n('dj-orm', 'ORM, Migrations & Admin', 'core', 'QuerySets, select_related/prefetch_related, migrations, and custom admin.', ['Models, relationships & migrations', 'Fixing N+1 with select_related / prefetch_related', 'Django Admin customization'], ['PostgreSQL', 'Django ORM'], null)
        ]},
        { id: 'dj-2', num: '02', title: 'DRF, Async, Testing & Production', subtitle: 'APIs, permissions, background tasks, and deployment.', nodes: [
          n('dj-drf', 'Django REST Framework & Auth', 'core', 'Serializers, ViewSets, permissions, throttling, and JWT/session auth.', ['Serializers & ModelViewSets', 'Custom permissions & pagination'], ['DRF', 'SimpleJWT'], 'https://www.django-rest-framework.org/'),
          n('dj-prod', 'Celery, Testing & Deployment', 'rec', 'Background tasks, pytest-django, Gunicorn/Uvicorn, and Whitenoise/Nginx.', ['pytest-django & factory_boy', 'Celery + Redis async tasks', 'Security checklist & Gunicorn deploy'], ['Celery', 'pytest-django', 'Gunicorn'], 'roadmaps/python-roadmap.html')
        ]}
      ]
    },
    'python-data-analysis': {
      title: 'Python for Data Analysis',
      accent: 'Analysis',
      eyebrow: 'PYTHON DATA ANALYSIS',
      subtitle: 'NumPy · Pandas · Polars · Matplotlib · Seaborn · Jupyter · DuckDB',
      category: 'ai',
      tags: ['python', 'data', 'pandas', 'numpy', 'analytics'],
      desc: 'Analyze, clean, transform, and visualize datasets using Python\'s scientific data stack.',
      phases: [
        { id: 'pda-1', num: '01', title: 'Vectorized Compute & DataFrames', subtitle: 'NumPy arrays, Pandas, Polars, and DuckDB.', nodes: [
          n('pda-np', 'NumPy & Vectorization', 'core', 'ndarrays, broadcasting, indexing, and universal functions.', ['Array creation, slicing & reshaping', 'Broadcasting & vectorized math'], ['NumPy'], 'https://numpy.org/doc/stable/'),
          n('pda-df', 'Pandas, Polars & DuckDB', 'core', 'Data cleaning, joins, groupby aggregations, and SQL-on-Parquet.', ['Handling missing values & types', 'GroupBy, pivot tables & merges', 'Fast queries with Polars & DuckDB'], ['Pandas', 'Polars', 'DuckDB'], 'https://docs.pola.rs/')
        ]},
        { id: 'pda-2', num: '02', title: 'Visualization & Reporting', subtitle: 'Exploratory plots and interactive notebooks.', nodes: [
          n('pda-viz', 'Matplotlib, Seaborn & Plotly', 'core', 'Histograms, boxplots, scatter matrices, and interactive charts.', ['Distribution & correlation plots', 'Interactive dashboards with Plotly'], ['Matplotlib', 'Seaborn', 'Plotly'], null)
        ]}
      ]
    },
    'software-architect': {
      title: 'Software Architect',
      accent: 'Architect',
      eyebrow: 'SOFTWARE ARCHITECT',
      subtitle: 'Architecture Styles · DDD · Distributed Systems · Security · Trade-offs',
      category: 'cs',
      tags: ['architecture', 'system-design', 'ddd', 'distributed'],
      desc: 'Make high-leverage technical decisions across modularity, distributed data, reliability, security, and team topology.',
      phases: [
        { id: 'sa-1', num: '01', title: 'Design & Architectural Styles', subtitle: 'Modular monoliths, microservices, event-driven, and DDD.', nodes: [
          n('sa-styles', 'Architectural Patterns & DDD', 'core', 'Layered, Hexagonal, Modular Monolith, Microservices, and CQRS.', ['Bounded contexts & Domain-Driven Design', 'Hexagonal / Clean Architecture', 'Monolith vs Microservices trade-offs'], ['DDD', 'ADRs', 'C4 Model'], 'https://c4model.com/'),
          n('sa-dist', 'Distributed Systems & Reliability', 'core', 'CAP/PACELC, consensus, sagas, idempotency, and observability.', ['Consistency models & Saga pattern', 'Backpressure, retries & circuit breakers', 'SLOs, threat modeling & FinOps'], ['OpenTelemetry', 'Kafka', 'ADRs'], 'roadmap.html?track=system-design')
        ]}
      ]
    },
    'qa': {
      title: 'QA & Test Engineer',
      accent: 'Engineer',
      eyebrow: 'QA & TEST AUTOMATION',
      subtitle: 'Test Strategy · Playwright · API Testing · Performance · CI',
      category: 'role',
      tags: ['qa', 'testing', 'playwright', 'automation'],
      desc: 'Ensure software quality through risk-based test strategy, automated E2E/API suites, load testing, and CI quality gates.',
      phases: [
        { id: 'qa-1', num: '01', title: 'Testing Foundations & Automation', subtitle: 'Test pyramid, exploratory testing, and browser/API automation.', nodes: [
          n('qa-core', 'Test Design & Exploratory Testing', 'core', 'Boundary value analysis, equivalence partitioning, and bug reporting.', ['Test pyramid & risk-based testing', 'Boundary & state-transition testing', 'Clear reproduction steps & triage'], ['TestRail', 'Jira'], null),
          n('qa-auto', 'E2E, API & Load Automation', 'core', 'Playwright, Postman/Newman, k6 load testing, and CI integration.', ['Page Object Model & deterministic selectors', 'API contract & schema assertions', 'Load testing with k6 in GitHub Actions'], ['Playwright', 'Postman', 'k6'], 'https://playwright.dev/')
        ]}
      ]
    },
    'android': {
      title: 'Android Developer',
      accent: 'Developer',
      eyebrow: 'ANDROID DEVELOPER',
      subtitle: 'Kotlin · Jetpack Compose · Coroutines · Room · Play Store',
      category: 'mobile',
      tags: ['android', 'kotlin', 'mobile', 'compose'],
      desc: 'Build modern native Android apps using Kotlin, Jetpack Compose, unidirectional data flow, and offline-first storage.',
      phases: [
        { id: 'and-1', num: '01', title: 'Kotlin & App Fundamentals', subtitle: 'Kotlin language, Android lifecycle, and Jetpack Compose UI.', nodes: [
          n('and-kt', 'Kotlin & Coroutines', 'core', 'Null safety, data classes, Flow, and structured concurrency.', ['Null safety & extension functions', 'Coroutines & StateFlow', 'Gradle build configuration'], ['Kotlin', 'Android Studio'], 'https://developer.android.com/kotlin'),
          n('and-ui', 'Jetpack Compose & Architecture', 'core', 'Declarative UI, ViewModel, Navigation, Hilt DI, and Room DB.', ['Compose state hoisting & theming', 'MVVM / MVI with ViewModel', 'Retrofit + Room offline-first sync'], ['Jetpack Compose', 'Room', 'Hilt'], 'https://developer.android.com/compose')
        ]}
      ]
    },
    'ios': {
      title: 'iOS Developer',
      accent: 'Developer',
      eyebrow: 'IOS DEVELOPER',
      subtitle: 'Swift · SwiftUI · Concurrency · SwiftData · App Store',
      category: 'mobile',
      tags: ['ios', 'swift', 'swiftui', 'mobile'],
      desc: 'Create fast, native Apple-platform applications with Swift, SwiftUI, async/await, and Xcode instrumentation.',
      phases: [
        { id: 'ios-1', num: '01', title: 'Swift & Apple Ecosystem', subtitle: 'Swift language, SwiftUI, and modern concurrency.', nodes: [
          n('ios-swift', 'Swift & Concurrency', 'core', 'Optionals, protocols, value types, actors, and async/await.', ['Optionals, structs vs classes & protocols', 'Swift Concurrency (async/await, Actors)', 'ARC memory management'], ['Swift', 'Xcode'], 'https://www.swift.org/documentation/'),
          n('ios-ui', 'SwiftUI, Persistence & Testing', 'core', 'Declarative views, @Observable, SwiftData, and XCTest.', ['SwiftUI layouts & navigation', 'URLSession & SwiftData / CoreData', 'Instruments profiling & TestFlight'], ['SwiftUI', 'SwiftData', 'XCTest'], 'https://developer.apple.com/tutorials/swiftui')
        ]}
      ]
    },
    'flutter': {
      title: 'Flutter Developer',
      accent: 'Developer',
      eyebrow: 'FLUTTER DEVELOPER',
      subtitle: 'Dart · Widgets · State Management · Native Channels · Multiplatform',
      category: 'mobile',
      tags: ['flutter', 'dart', 'mobile', 'cross-platform'],
      desc: 'Build cross-platform iOS, Android, web, and desktop apps from a single Dart codebase with Flutter.',
      phases: [
        { id: 'fl-1', num: '01', title: 'Dart & Flutter UI', subtitle: 'Dart language, widget trees, and responsive layouts.', nodes: [
          n('fl-dart', 'Dart Language & Async', 'core', 'Sound null safety, Futures, Streams, and Isolates.', ['Null safety & pattern matching', 'async/await, Futures & Streams'], ['Dart', 'Flutter CLI'], 'https://dart.dev/guides'),
          n('fl-ui', 'Widgets, State & Storage', 'core', 'Stateless/Stateful widgets, Riverpod/BLoC, GoRouter, and testing.', ['Widget tree & RenderObjects', 'State management (Riverpod / BLoC)', 'Widget & integration tests'], ['Flutter', 'Riverpod', 'GoRouter'], 'https://docs.flutter.dev/')
        ]}
      ]
    },
    'react-native': {
      title: 'React Native',
      accent: 'Native',
      eyebrow: 'REACT NATIVE',
      subtitle: 'Expo · New Architecture · Navigation · Reanimated · Native Modules',
      category: 'mobile',
      tags: ['react-native', 'react', 'mobile', 'typescript'],
      desc: 'Build native iOS and Android apps with React, TypeScript, Expo, and native gesture/animation pipelines.',
      phases: [
        { id: 'rn-1', num: '01', title: 'Core React Native & Expo', subtitle: 'Native primitives, Expo Router, and animations.', nodes: [
          n('rn-core', 'Core Components, Flexbox & Expo', 'core', 'View, Text, FlatList/FlashList, Expo Router, and platform APIs.', ['Expo managed workflow & EAS Build', 'Virtualized lists (FlashList)', 'Expo Router file-based navigation'], ['React Native', 'Expo', 'TypeScript'], 'https://docs.expo.dev/'),
          n('rn-perf', 'Animations, Storage & Releases', 'rec', 'Reanimated, Gesture Handler, MMKV/SQLite, and OTA updates.', ['60/120fps animations with Reanimated', 'Offline storage & App/Play Store deploy'], ['Reanimated', 'EAS'], null)
        ]}
      ]
    },
    'blockchain': {
      title: 'Blockchain & Web3 Developer',
      accent: 'Developer',
      eyebrow: 'BLOCKCHAIN DEVELOPER',
      subtitle: 'Cryptography · EVM · Solidity · Foundry · Smart Contract Security',
      category: 'role',
      tags: ['blockchain', 'web3', 'solidity', 'security'],
      desc: 'Understand distributed consensus, EVM internals, Solidity smart contracts, Foundry testing, and smart-contract auditing.',
      phases: [
        { id: 'bc-1', num: '01', title: 'Core Protocols & Smart Contracts', subtitle: 'Hashing, Merkle trees, EVM, Solidity, and security.', nodes: [
          n('bc-core', 'Blockchain & Cryptography Basics', 'core', 'Hashes, Merkle trees, ECDSA signatures, consensus, and L1/L2s.', ['UTXO vs Account/EVM models', 'Gas, transactions & finality', 'Wallets & JSON-RPC'], ['Ethereum', 'viem', 'ethers.js'], 'https://ethereum.org/en/developers/docs/'),
          n('bc-sol', 'Solidity, Foundry & Auditing', 'core', 'ERC standards, Foundry fuzzing, and reentrancy/access-control defense.', ['Solidity storage layout & ERC-20/721', 'Foundry unit & invariant fuzz testing', 'Reentrancy, oracle manipulation & audits'], ['Solidity', 'Foundry', 'Slither'], 'https://book.getfoundry.sh/')
        ]}
      ]
    },
    'game-developer': {
      title: 'Game Developer',
      accent: 'Developer',
      eyebrow: 'GAME DEVELOPER',
      subtitle: 'Game Loops · Math · Godot / Unreal / Unity · Shaders · Physics',
      category: 'role',
      tags: ['gamedev', 'graphics', 'c++', 'godot', 'unity'],
      desc: 'Build interactive 2D and 3D games: game loops, vector/matrix math, physics, shaders, audio, and engine architecture.',
      phases: [
        { id: 'gd-1', num: '01', title: 'Core Engine & Math', subtitle: 'Game loops, linear algebra, and engine workflows.', nodes: [
          n('gd-math', 'Game Math & Loop Architecture', 'core', 'Delta time, vectors, dot/cross products, quaternions, and ECS.', ['Fixed vs variable timestep loops', '2D/3D vectors, matrices & quaternions', 'Entity-Component-System (ECS) pattern'], ['Linear Algebra', 'ECS'], null),
          n('gd-eng', 'Engines, Physics & Shaders', 'core', 'Godot / Unity / Unreal, collision detection, and GLSL/HLSL shaders.', ['Rigidbodies, raycasting & state machines', 'GLSL/HLSL fragment & vertex shaders', 'Profiling frame times (60/120 FPS)'], ['Godot', 'Unreal Engine', 'Unity'], 'https://docs.godotengine.org/')
        ]}
      ]
    },
    'technical-writer': {
      title: 'Technical Writer',
      accent: 'Writer',
      eyebrow: 'TECHNICAL WRITER',
      subtitle: 'Docs-as-Code · Diátaxis · API Docs · OpenAPI · Clarity',
      category: 'role',
      tags: ['writing', 'docs', 'openapi', 'markdown'],
      desc: 'Craft clear developer documentation, tutorials, architecture guides, and OpenAPI references using Docs-as-Code workflows.',
      phases: [
        { id: 'tw-1', num: '01', title: 'Information Architecture & Tooling', subtitle: 'Diátaxis framework, Docs-as-Code, and API references.', nodes: [
          n('tw-dia', 'Diátaxis & Technical Clarity', 'core', 'Tutorials, How-To guides, Reference, and Explanation.', ['Active voice & concise editing', 'Structuring docs with Diátaxis', 'Code samples that actually run'], ['Diátaxis', 'Markdown'], 'https://diataxis.fr/'),
          n('tw-tools', 'Docs-as-Code & API Docs', 'core', 'Git workflows, static site generators, and OpenAPI/Swagger.', ['Markdown/MDX, Docusaurus & MkDocs', 'Documenting REST APIs with OpenAPI', 'Automated link & style linting (Vale)'], ['Git', 'MkDocs', 'Vale', 'OpenAPI'], null)
        ]}
      ]
    },
    'ux-design': {
      title: 'UX Designer',
      accent: 'Designer',
      eyebrow: 'UX & PRODUCT DESIGN',
      subtitle: 'User Research · Wireframing · Design Systems · Accessibility',
      category: 'role',
      tags: ['ux', 'design', 'figma', 'accessibility'],
      desc: 'Design intuitive, accessible digital products through user research, information architecture, prototyping, and design systems.',
      phases: [
        { id: 'ux-1', num: '01', title: 'Research, Flows & Systems', subtitle: 'User research, wireframes, Figma components, and usability testing.', nodes: [
          n('ux-res', 'User Research & Information Architecture', 'core', 'Interviews, user journeys, card sorting, and mental models.', ['User interviews & usability testing', 'User flows & wireframing', 'WCAG contrast & accessibility'], ['Figma', 'FigJam'], null),
          n('ux-sys', 'Visual Hierarchy & Design Systems', 'core', 'Typography, spacing scales, tokens, and interactive prototypes.', ['Design tokens (color, type, spacing)', 'Component variants & states', 'Developer handoff & design QA'], ['Figma', 'Storybook'], null)
        ]}
      ]
    },
    'product-manager': {
      title: 'Product Manager',
      accent: 'Manager',
      eyebrow: 'PRODUCT MANAGER',
      subtitle: 'Discovery · Roadmapping · Metrics · Prioritization · Execution',
      category: 'role',
      tags: ['product', 'strategy', 'metrics', 'agile'],
      desc: 'Discover high-value user problems, align engineering and design, prioritize ruthlessly, and measure product outcomes.',
      phases: [
        { id: 'pm-1', num: '01', title: 'Discovery, Strategy & Delivery', subtitle: 'Customer discovery, PRDs, North Star metrics, and iteration.', nodes: [
          n('pm-disc', 'Product Discovery & Strategy', 'core', 'Problem framing, user interviews, competitive analysis, and PRDs.', ['Continuous customer discovery', 'Writing crisp PRDs & acceptance criteria', 'RICE / MoSCoW prioritization'], ['Linear', 'Notion'], null),
          n('pm-met', 'Analytics, Experimentation & GTM', 'core', 'Funnels, retention cohorts, A/B testing, and launch readiness.', ['North Star & guardrail metrics', 'Cohort retention & funnel analysis', 'Cross-functional launch & iteration'], ['PostHog', 'Amplitude'], null)
        ]}
      ]
    },
    'engineering-manager': {
      title: 'Engineering Manager',
      accent: 'Manager',
      eyebrow: 'ENGINEERING MANAGER',
      subtitle: 'People Leadership · Delivery · Hiring · Architecture · Culture',
      category: 'role',
      tags: ['management', 'leadership', 'delivery', 'culture'],
      desc: 'Grow high-trust engineering teams through clear expectations, psychological safety, technical delivery, and career coaching.',
      phases: [
        { id: 'em-1', num: '01', title: 'People, Process & Strategy', subtitle: '1:1s, feedback, hiring, DORA metrics, and cross-team alignment.', nodes: [
          n('em-ppl', 'People Growth & Team Health', 'core', 'Effective 1:1s, SBI feedback, career ladders, and structured hiring.', ['Coaching & delegation', 'Giving actionable feedback', 'Inclusive, calibrated hiring loops'], ['1:1s', 'Career Ladders'], null),
          n('em-del', 'Technical Delivery & Reliability', 'core', 'DORA metrics, incident culture, tech-debt budgeting, and roadmaps.', ['DORA metrics (lead time, CFR, MTTR)', 'Blameless postmortems', 'Balancing features vs platform health'], ['DORA', 'RFCs'], null)
        ]}
      ]
    },
    'devrel': {
      title: 'Developer Relations (DevRel)',
      accent: 'Advocate',
      eyebrow: 'DEVELOPER RELATIONS',
      subtitle: 'Community · Technical Content · SDK DX · Talks · Feedback Loops',
      category: 'role',
      tags: ['devrel', 'community', 'dx', 'docs'],
      desc: 'Bridge engineering teams and developer communities through great SDK developer experience, sample apps, talks, and product feedback.',
      phases: [
        { id: 'dr-1', num: '01', title: 'DX, Content & Community', subtitle: 'Friction logs, demos, workshops, and product advocacy.', nodes: [
          n('dr-dx', 'Developer Experience (DX) & Content', 'core', 'Quickstarts, friction logging, sample repos, and video/written guides.', ['Running first-5-minute friction logs', 'Building crisp starter templates', 'Technical talks & live workshops'], ['GitHub', 'Markdown'], null),
          n('dr-com', 'Community & Product Feedback', 'core', 'Discord/GitHub discussions, ambassador programs, and roadmap input.', ['Closing the loop with product/eng teams', 'Measuring adoption & activation'], ['Discord', 'GitHub'], null)
        ]}
      ]
    },
    'computer-science': {
      title: 'Computer Science',
      accent: 'Science',
      eyebrow: 'COMPUTER SCIENCE',
      subtitle: 'DSA · OS · Compilers · Databases · Networking · Theory',
      category: 'cs',
      tags: ['cs', 'algorithms', 'dsa', 'os', 'compilers'],
      desc: 'Build deep first-principles mastery of algorithms, data structures, computer architecture, operating systems, databases, and networks.',
      phases: [
        { id: 'cs-1', num: '01', title: 'Algorithms & Complexity', subtitle: 'Asymptotic analysis, trees, graphs, and dynamic programming.', nodes: [
          n('cs-dsa', 'Data Structures & Algorithms', 'core', 'Big-O, arrays, hash tables, trees, heaps, graphs, and DP.', ['Time/space complexity (Big-O)', 'BFS, DFS, Dijkstra & topological sort', 'Dynamic programming & greedy algorithms'], ['C / Python / C++'], 'blogs/gfg.html'),
          n('cs-arch', 'Computer Architecture & OS', 'core', 'Digital logic, CPU pipelines, caches, virtual memory, and concurrency.', ['CPU, cache lines & memory hierarchy', 'Processes, threads & scheduling', 'Virtual memory, paging & locks'], ['OSTEP', 'C'], 'https://pages.cs.wisc.edu/~remzi/OSTEP/')
        ]},
        { id: 'cs-2', num: '02', title: 'Systems, Compilers & Theory', subtitle: 'Databases, networking internals, and formal languages.', nodes: [
          n('cs-db-net', 'Database & Network Internals', 'rec', 'B+Trees, WAL, ACID, TCP congestion control, and DNS.', ['B+Trees & write-ahead logging', 'TCP flow/congestion control'], ['PostgreSQL', 'Wireshark'], null),
          n('cs-comp', 'Compilers & Automata', 'spec', 'Lexing, parsing (ASTs), type checking, and IR codegen.', ['Lexers, recursive-descent parsers & ASTs', 'Finite automata & Turing machines'], ['LLVM', 'Crafting Interpreters'], 'https://craftinginterpreters.com/')
        ]}
      ]
    },
    'system-design': {
      title: 'System Design',
      accent: 'Design',
      eyebrow: 'SYSTEM DESIGN',
      subtitle: 'Scalability · Load Balancing · Sharding · Caching · Consensus',
      category: 'cs',
      tags: ['system-design', 'architecture', 'scaling', 'distributed'],
      desc: 'Design large-scale, fault-tolerant distributed systems: capacity estimation, partitioning, replication, caching, and rate limiting.',
      phases: [
        { id: 'sd-1', num: '01', title: 'Building Blocks & Scaling', subtitle: 'Latency numbers, load balancers, caching, and database scaling.', nodes: [
          n('sd-bb', 'Core Scaling Primitives', 'core', 'DNS, CDNs, L4/L7 load balancers, consistent hashing, and Redis.', ['Vertical vs horizontal scaling', 'Consistent hashing & partitioning', 'Read replicas, sharding & CQRS'], ['Redis', 'Nginx', 'Kafka'], null),
          n('sd-rel', 'Consistency, Queues & Case Studies', 'core', 'CAP/PACELC, rate limiters, URL shorteners, feeds, and chat systems.', ['Token bucket / sliding window rate limiters', 'Designing a distributed URL shortener & chat', 'Idempotency, retries & backpressure'], ['System Design Primer'], 'https://github.com/donnemartin/system-design-primer')
        ]}
      ]
    },
    'javascript': {
      title: 'JavaScript',
      accent: 'Roadmap',
      eyebrow: 'JAVASCRIPT',
      subtitle: 'Execution Context · Closures · Event Loop · Async · Browser APIs',
      category: 'lang',
      tags: ['javascript', 'web', 'frontend', 'nodejs'],
      desc: 'Deeply master JavaScript beyond syntax: prototypes, closures, the event loop, microtasks, modules, and memory management.',
      phases: [
        { id: 'js-1', num: '01', title: 'Language Mechanics & Async', subtitle: 'Scope, prototypes, promises, and modern ES2024+.', nodes: [
          n('js-core', 'Scope, Closures & Prototypes', 'core', 'Hoisting, lexical scope, `this` binding, and prototype chains.', ['Lexical scope & closures', 'this binding (call/apply/bind)', 'Prototypal inheritance & classes'], ['ES2024'], 'https://javascript.info/'),
          n('js-async', 'Event Loop, Promises & Modules', 'core', 'Call stack, microtask queue, async/await, and ESM.', ['Macrotasks vs microtasks', 'Promise.all / allSettled / race', 'ES Modules & tree-shaking'], ['Chrome DevTools'], 'https://developer.mozilla.org/en-US/docs/Web/JavaScript')
        ]}
      ]
    },
    'typescript': {
      title: 'TypeScript',
      accent: 'Roadmap',
      eyebrow: 'TYPESCRIPT',
      subtitle: 'Type System · Generics · Narrowing · Mapped Types · Zod',
      category: 'lang',
      tags: ['typescript', 'javascript', 'web'],
      desc: 'Master TypeScript\'s structural type system, generics, discriminated unions, conditional types, and strict configuration.',
      phases: [
        { id: 'ts-1', num: '01', title: 'Type System Mastery', subtitle: 'Narrowing, generics, utility types, and runtime validation.', nodes: [
          n('ts-base', 'Types, Interfaces & Narrowing', 'core', 'Discriminated unions, type guards, unknown vs any, and satisfies.', ['Discriminated unions & exhaustive checks', 'Type predicates & narrowing', 'strict: true & noUncheckedIndexedAccess'], ['tsc', 'VS Code'], 'https://www.typescriptlang.org/docs/handbook/intro.html'),
          n('ts-adv', 'Generics & Advanced Types', 'rec', 'Generic constraints, keyof, typeof, infer, and Zod schemas.', ['Generics & utility types (Pick, Omit, Record)', 'Mapped & conditional types', 'Runtime validation with Zod'], ['TypeScript', 'Zod'], null)
        ]}
      ]
    },
    'react': {
      title: 'React',
      accent: 'Roadmap',
      eyebrow: 'REACT',
      subtitle: 'Components · Hooks · State · Server Components · Testing',
      category: 'frontend',
      tags: ['react', 'frontend', 'javascript', 'typescript'],
      desc: 'Master React\'s mental model: rendering, hooks, state management, routing, performance, and testing.',
      phases: [
        { id: 'rc-1', num: '01', title: 'Core React & Ecosystem', subtitle: 'JSX, hooks, data fetching, and performance optimization.', nodes: [
          n('rc-core', 'Components, Props & Hooks', 'core', 'useState, useEffect, useRef, useMemo, and custom hooks.', ['Thinking in React & state lifting', 'Avoiding unnecessary useEffect', 'Custom hooks & Context API'], ['React 19', 'Vite'], 'https://react.dev/learn'),
          n('rc-eco', 'Routing, Data Fetching & Testing', 'rec', 'React Router / Next.js, TanStack Query, Zustand, and Testing Library.', ['Server state with TanStack Query', 'Forms & validation', 'React Testing Library + Vitest'], ['TanStack Query', 'Zustand'], null)
        ]}
      ]
    },
    'nextjs': {
      title: 'Next.js',
      accent: 'Roadmap',
      eyebrow: 'NEXT.JS',
      subtitle: 'App Router · Server Components · Server Actions · Caching · Edge',
      category: 'frontend',
      tags: ['nextjs', 'react', 'full-stack', 'typescript'],
      desc: 'Build full-stack React applications using Next.js App Router, Server Components, streaming, caching, and deployment.',
      phases: [
        { id: 'nx-1', num: '01', title: 'App Router & Full-Stack Patterns', subtitle: 'RSCs, Server Actions, auth, and production optimization.', nodes: [
          n('nx-app', 'App Router & Server Components', 'core', 'Layouts, loading/error boundaries, RSC vs Client Components.', ['File-based routing & layouts', 'Streaming with Suspense', 'Next/Image & Font optimization'], ['Next.js', 'React'], 'https://nextjs.org/docs'),
          n('nx-data', 'Data Mutations, Auth & Deployment', 'core', 'Server Actions, Route Handlers, caching/revalidation, and middleware.', ['Server Actions & Zod validation', 'Revalidation (revalidatePath / Tag)', 'Middleware & Auth.js'], ['Next.js', 'Vercel'], null)
        ]}
      ]
    },
    'vue': {
      title: 'Vue.js',
      accent: 'Roadmap',
      eyebrow: 'VUE.JS',
      subtitle: 'Composition API · Reactivity · Pinia · Vue Router · Nuxt',
      category: 'frontend',
      tags: ['vue', 'frontend', 'javascript', 'typescript'],
      desc: 'Build reactive web apps with Vue 3\'s Composition API, Pinia state management, Vue Router, and Nuxt.',
      phases: [
        { id: 'vu-1', num: '01', title: 'Vue 3 & Ecosystem', subtitle: 'Reactivity, single-file components, Pinia, and Nuxt.', nodes: [
          n('vu-core', 'SFCs & Composition API', 'core', 'ref, reactive, computed, watch, props/emits, and slots.', ['script setup & reactivity system', 'Composable functions', 'Vue Router & guards'], ['Vue 3', 'Vite'], 'https://vuejs.org/guide/introduction.html'),
          n('vu-eco', 'Pinia, Nuxt & Testing', 'rec', 'Pinia stores, Nuxt SSR/SSG, and Vitest.', ['Pinia state management', 'Nuxt full-stack routing'], ['Pinia', 'Nuxt'], 'https://nuxt.com/docs')
        ]}
      ]
    },
    'angular': {
      title: 'Angular',
      accent: 'Roadmap',
      eyebrow: 'ANGULAR',
      subtitle: 'Standalone Components · Signals · RxJS · DI · Forms',
      category: 'frontend',
      tags: ['angular', 'typescript', 'frontend'],
      desc: 'Build enterprise TypeScript applications with Angular standalone components, Signals, RxJS, and dependency injection.',
      phases: [
        { id: 'ng-1', num: '01', title: 'Modern Angular', subtitle: 'Signals, RxJS, routing, and reactive forms.', nodes: [
          n('ng-core', 'Components, Signals & DI', 'core', 'Standalone components, Signal reactivity, and hierarchical DI.', ['Standalone components & control flow', 'Signals (signal, computed, effect)', 'Services & Dependency Injection'], ['Angular', 'TypeScript'], 'https://angular.dev/'),
          n('ng-rxjs', 'RxJS, Router & Reactive Forms', 'rec', 'Observables, operators, lazy routes, and HttpClient interceptors.', ['RxJS switchMap, catchError & async pipe', 'Reactive Forms & validators'], ['RxJS', 'Angular CLI'], null)
        ]}
      ]
    },
    'nodejs': {
      title: 'Node.js',
      accent: 'Roadmap',
      eyebrow: 'NODE.JS',
      subtitle: 'Event Loop · Streams · Express/Fastify · Auth · Testing',
      category: 'lang',
      tags: ['nodejs', 'backend', 'javascript', 'typescript'],
      desc: 'Build fast, non-blocking backend services and CLIs with Node.js, streams, worker threads, and TypeScript.',
      phases: [
        { id: 'nd-1', num: '01', title: 'Runtime & Backend Services', subtitle: 'libuv event loop, fs/streams, HTTP frameworks, and testing.', nodes: [
          n('nd-core', 'Event Loop, Streams & Modules', 'core', 'libuv phases, Buffer, readable/writable streams, and ESM.', ['Node event loop & non-blocking I/O', 'Streams & backpressure', 'Built-in test runner & env files'], ['Node.js', 'pnpm'], 'https://nodejs.org/en/learn'),
          n('nd-api', 'APIs, Databases & Production', 'core', 'Fastify/Express, Prisma/Drizzle, Pino logging, and PM2/Docker.', ['Fastify/Express middleware & error handling', 'PostgreSQL + Redis integration', 'Graceful shutdown & health checks'], ['Fastify', 'Express', 'Prisma'], null)
        ]}
      ]
    },
    'golang': {
      title: 'Go (Golang)',
      accent: 'Roadmap',
      eyebrow: 'GO DEVELOPER',
      subtitle: 'Interfaces · Goroutines · Channels · Stdlib HTTP · CLI/Cloud',
      category: 'lang',
      tags: ['go', 'golang', 'backend', 'devops'],
      desc: 'Write simple, fast, concurrent backend services and cloud-native CLI tools in Go.',
      phases: [
        { id: 'go-1', num: '01', title: 'Go Language & Concurrency', subtitle: 'Structs, interfaces, error handling, goroutines, and channels.', nodes: [
          n('go-core', 'Core Go & Interfaces', 'core', 'Slices, maps, pointers, implicit interfaces, and explicit errors.', ['Packages, slices, maps & structs', 'Implicit interfaces & composition', 'Explicit error handling & wrapping'], ['Go', 'gopls'], 'https://go.dev/doc/effective_go'),
          n('go-conc', 'Goroutines, Channels & Net/HTTP', 'core', 'CSP concurrency, select, context.Context, and standard-library HTTP.', ['Goroutines, channels & sync.Mutex', 'context.Context cancellation & timeouts', 'net/http servers & table-driven tests'], ['net/http', 'go test'], 'https://gobyexample.com/')
        ]}
      ]
    },
    'rust': {
      title: 'Rust',
      accent: 'Roadmap',
      eyebrow: 'RUST DEVELOPER',
      subtitle: 'Ownership · Borrowing · Lifetimes · Traits · Async · Cargo',
      category: 'lang',
      tags: ['rust', 'systems', 'backend', 'security'],
      desc: 'Build memory-safe, zero-cost-abstraction systems, CLIs, WebAssembly, and high-throughput backends in Rust.',
      phases: [
        { id: 'rs-1', num: '01', title: 'Ownership & Type System', subtitle: 'Move semantics, borrowing, lifetimes, enums, and traits.', nodes: [
          n('rs-own', 'Ownership, Borrowing & Lifetimes', 'core', 'Move semantics, immutable/mutable borrows, and lifetime elision.', ['Stack vs Heap & move semantics', 'Borrow checker rules', 'Lifetimes & smart pointers (Box, Rc, Arc)'], ['rustc', 'Cargo', 'Clippy'], 'https://doc.rust-lang.org/book/'),
          n('rs-eco', 'Enums, Traits & Async (Tokio)', 'core', 'Pattern matching, Result/Option, traits, generics, and Axum/Tokio.', ['Result, Option & ? error propagation', 'Traits, generics & derive macros', 'Async Rust with Tokio & Axum'], ['Tokio', 'Axum', 'Serde'], null)
        ]}
      ]
    },
    'java': {
      title: 'Java',
      accent: 'Roadmap',
      eyebrow: 'JAVA DEVELOPER',
      subtitle: 'JVM · OOP · Streams · Spring Boot · Maven/Gradle · JUnit',
      category: 'lang',
      tags: ['java', 'backend', 'spring', 'oop'],
      desc: 'Master modern Java (17/21+), JVM internals, Collections, Streams, and enterprise microservices with Spring Boot.',
      phases: [
        { id: 'jv-1', num: '01', title: 'Modern Java & Spring Boot', subtitle: 'OOP, Collections, Streams, Virtual Threads, and Spring.', nodes: [
          n('jv-core', 'Core Java & JVM', 'core', 'Records, sealed classes, Collections, Streams, and GC basics.', ['OOP, generics & Collections Framework', 'Streams API & Optional', 'JVM memory & Virtual Threads'], ['JDK 21+', 'Maven / Gradle'], 'https://dev.java/learn/'),
          n('jv-spring', 'Spring Boot & Testing', 'core', 'Spring Data JPA, Spring Security, REST controllers, and JUnit 5.', ['Spring Boot DI & REST APIs', 'JPA/Hibernate & Flyway migrations', 'JUnit 5 + Mockito + Testcontainers'], ['Spring Boot', 'JUnit 5'], 'https://spring.io/guides')
        ]}
      ]
    },
    'spring-boot': {
      title: 'Spring Boot',
      accent: 'Boot',
      eyebrow: 'SPRING BOOT',
      subtitle: 'IoC/DI · Spring MVC · Spring Data JPA · Security · Actuator',
      category: 'lang',
      tags: ['java', 'spring', 'backend', 'api'],
      desc: 'Build production Java microservices with Spring Boot, Spring Data JPA, Spring Security, Actuator, and Testcontainers.',
      phases: [
        { id: 'sb-1', num: '01', title: 'Core Spring & Data', subtitle: 'Dependency injection, REST APIs, and JPA persistence.', nodes: [
          n('sb-core', 'IoC Container, Auto-Config & Web MVC', 'core', 'Beans, @RestController, validation, and exception handling.', ['Spring IoC & @ConfigurationProperties', 'REST endpoints & Bean Validation'], ['Spring Boot', 'Maven'], 'https://spring.io/guides'),
          n('sb-data', 'Spring Data JPA, Security & Testing', 'core', 'Repositories, Flyway migrations, OAuth2/JWT, and Actuator.', ['Spring Data JPA & Flyway', 'Spring Security filter chains', 'Actuator health & Prometheus metrics'], ['Spring Security', 'Testcontainers'], null)
        ]}
      ]
    },
    'aspnet-core': {
      title: 'ASP.NET Core',
      accent: 'Core',
      eyebrow: 'ASP.NET CORE',
      subtitle: 'C# · Minimal APIs · EF Core · Middleware · Identity · OpenTelemetry',
      category: 'lang',
      tags: ['csharp', 'dotnet', 'backend', 'api'],
      desc: 'Build high-performance cross-platform web APIs and services using C#, .NET, ASP.NET Core, and Entity Framework Core.',
      phases: [
        { id: 'an-1', num: '01', title: 'C# & ASP.NET Core', subtitle: 'Middleware, DI, Minimal APIs, and EF Core.', nodes: [
          n('an-core', 'Minimal APIs, Controllers & DI', 'core', 'Built-in DI, middleware pipeline, routing, and OpenAPI.', ['Request pipeline & middleware', 'Dependency Injection lifetimes'], ['.NET 9', 'C#'], 'https://learn.microsoft.com/en-us/aspnet/core/'),
          n('an-ef', 'EF Core, Auth & Testing', 'core', 'Migrations, LINQ, Identity/JWT, and xUnit integration tests.', ['Entity Framework Core & migrations', 'ASP.NET Core Identity & JWT'], ['EF Core', 'xUnit'], null)
        ]}
      ]
    },
    'php': {
      title: 'PHP & Laravel',
      accent: 'Laravel',
      eyebrow: 'PHP DEVELOPER',
      subtitle: 'Modern PHP 8+ · Composer · OOP · Laravel · Eloquent · Pest',
      category: 'lang',
      tags: ['php', 'laravel', 'backend', 'web'],
      desc: 'Build modern typed PHP 8+ applications and APIs with Composer, Laravel, Eloquent ORM, queues, and Pest testing.',
      phases: [
        { id: 'ph-1', num: '01', title: 'Modern PHP & Laravel', subtitle: 'Strict types, Composer, Eloquent, and automated tests.', nodes: [
          n('ph-core', 'PHP 8+ & Composer', 'core', 'Strict types, enums, attributes, PSR standards, and Composer.', ['PHP 8 type system & attributes', 'PSR-4 autoloading & Composer'], ['PHP 8.3+', 'Composer'], 'https://www.php.net/manual/en/'),
          n('ph-lar', 'Laravel, Eloquent & Pest', 'core', 'Routing, Eloquent ORM, Sanctum auth, queues, and Pest.', ['Eloquent relationships & migrations', 'Laravel Queues & Horizon'], ['Laravel', 'Pest'], 'https://laravel.com/docs')
        ]}
      ]
    },
    'cpp': {
      title: 'C++',
      accent: 'Roadmap',
      eyebrow: 'C++ DEVELOPER',
      subtitle: 'RAII · Smart Pointers · STL · Templates · CMake · Performance',
      category: 'lang',
      tags: ['cpp', 'systems', 'gamedev', 'performance'],
      desc: 'Master modern C++ (C++17/20/23): RAII, smart pointers, move semantics, STL containers/algorithms, templates, and CMake.',
      phases: [
        { id: 'cpp-1', num: '01', title: 'Modern C++ & STL', subtitle: 'RAII, move semantics, smart pointers, and CMake.', nodes: [
          n('cpp-raii', 'RAII, Smart Pointers & Move Semantics', 'core', 'unique_ptr, shared_ptr, rvalue references, and Rule of 0/5.', ['RAII resource management', 'std::unique_ptr & std::shared_ptr', 'Move semantics & std::move'], ['C++20', 'CMake', 'Clang'], 'https://www.learncpp.com/'),
          n('cpp-stl', 'STL, Templates & Concurrency', 'core', 'Containers, ranges, concepts, std::thread, and sanitizers.', ['STL containers & <algorithm>', 'Templates, constexpr & Concepts', 'ASan, UBSan & Valgrind'], ['STL', 'GoogleTest'], 'https://en.cppreference.com/w/cpp')
        ]}
      ]
    },
    'bash': {
      title: 'Bash & Shell Scripting',
      accent: 'Scripting',
      eyebrow: 'BASH & SHELL',
      subtitle: 'POSIX · Pipes · Redirection · grep/awk/sed · Strict Mode · Automation',
      category: 'infra',
      tags: ['bash', 'linux', 'devops', 'scripting'],
      desc: 'Write safe, portable shell scripts for Linux automation, CI/CD pipelines, and security tooling.',
      phases: [
        { id: 'sh-1', num: '01', title: 'Shell Mastery', subtitle: 'Quoting, pipelines, text processing, and defensive scripting.', nodes: [
          n('sh-core', 'Streams, Pipes & Text Tools', 'core', 'stdin/stdout/stderr, grep, awk, sed, jq, and find/xargs.', ['Stream redirection (>, 2>&1, |)', 'grep, awk, sed & jq'], ['Bash', 'jq', 'ripgrep'], null),
          n('sh-safe', 'Strict Mode, Functions & Traps', 'core', 'set -euo pipefail, quoting, trap cleanup, and ShellCheck.', ['set -euo pipefail & safe quoting', 'Linting scripts with ShellCheck'], ['ShellCheck'], 'https://www.shellcheck.net/')
        ]}
      ]
    },
    'sql': {
      title: 'SQL',
      accent: 'Roadmap',
      eyebrow: 'SQL & QUERIES',
      subtitle: 'DDL/DML · JOINs · CTEs · Window Functions · Indexing',
      category: 'infra',
      tags: ['sql', 'databases', 'postgresql', 'data'],
      desc: 'Write clean, performant SQL queries across PostgreSQL, MySQL, and SQLite: joins, CTEs, window functions, and indexes.',
      phases: [
        { id: 'sql-1', num: '01', title: 'Querying & Optimization', subtitle: 'Relational algebra, joins, window functions, and EXPLAIN.', nodes: [
          n('sql-core', 'Queries, JOINs & Aggregations', 'core', 'INNER/LEFT/FULL JOIN, GROUP BY, HAVING, and subqueries.', ['Filtering, sorting & NULL semantics', 'JOIN types & set operations (UNION)', 'Aggregations & GROUP BY'], ['PostgreSQL', 'SQLite'], 'https://www.postgresqltutorial.com/'),
          n('sql-adv', 'CTEs, Window Functions & Indexes', 'core', 'WITH CTEs, OVER (PARTITION BY), transactions, and EXPLAIN.', ['Recursive & standard CTEs', 'RANK, DENSE_RANK, LAG/LEAD', 'B-Tree indexes & query plans'], ['EXPLAIN ANALYZE'], null)
        ]}
      ]
    },
    'postgresql-dba': {
      title: 'PostgreSQL DBA',
      accent: 'DBA',
      eyebrow: 'POSTGRESQL DBA',
      subtitle: 'MVCC · Vacuum · Replication · Backups · Tuning',
      category: 'infra',
      tags: ['postgresql', 'databases', 'sql', 'devops'],
      desc: 'Operate, tune, replicate, and back up production PostgreSQL clusters with confidence.',
      phases: [
        { id: 'pg-1', num: '01', title: 'Internals & Operations', subtitle: 'MVCC, WAL, autovacuum, streaming replication, and PITR.', nodes: [
          n('pg-int', 'MVCC, WAL & Autovacuum', 'core', 'Tuple visibility, transaction wraparound, and vacuum tuning.', ['MVCC & dead tuples', 'Write-Ahead Log (WAL) & checkpoints', 'Autovacuum tuning & bloat'], ['psql', 'pg_stat_statements'], 'https://www.postgresql.org/docs/current/'),
          n('pg-ha', 'High Availability, Backups & Pooling', 'core', 'pgBackRest, PITR, streaming replication, and PgBouncer.', ['Logical vs physical streaming replication', 'Point-in-Time Recovery (PITR)', 'Connection pooling with PgBouncer'], ['PgBouncer', 'pgBackRest', 'Patroni'], null)
        ]}
      ]
    },
    'mongodb': {
      title: 'MongoDB',
      accent: 'Roadmap',
      eyebrow: 'MONGODB',
      subtitle: 'Document Modeling · Aggregation Pipeline · Indexes · Sharding',
      category: 'infra',
      tags: ['mongodb', 'nosql', 'databases', 'backend'],
      desc: 'Model document schemas, build multi-stage aggregation pipelines, tune indexes, and operate replica sets in MongoDB.',
      phases: [
        { id: 'mg-1', num: '01', title: 'Document Design & Scaling', subtitle: 'Embedding vs referencing, aggregation, and replica sets.', nodes: [
          n('mg-core', 'Schema Design & Aggregation', 'core', 'Embedding vs referencing, $match/$group/$lookup, and compound indexes.', ['Embedding vs referencing patterns', 'Aggregation pipeline stages', 'ESR (Equality, Sort, Range) indexing'], ['MongoDB', 'mongosh', 'Compass'], 'https://www.mongodb.com/docs/'),
          n('mg-ops', 'Replica Sets & Sharding', 'rec', 'Write concerns, read preferences, and shard key selection.', ['Replica sets & automatic failover', 'Choosing shard keys'], ['MongoDB Atlas'], null)
        ]}
      ]
    },
    'redis': {
      title: 'Redis',
      accent: 'Roadmap',
      eyebrow: 'REDIS',
      subtitle: 'Data Structures · Caching · Pub/Sub · Streams · Eviction',
      category: 'infra',
      tags: ['redis', 'caching', 'databases', 'backend'],
      desc: 'Use Redis for low-latency caching, rate limiting, leaderboards, sessions, pub/sub, and reliable streams.',
      phases: [
        { id: 'rd-1', num: '01', title: 'Data Structures & Patterns', subtitle: 'Strings, hashes, sorted sets, TTLs, and persistence.', nodes: [
          n('rd-ds', 'Core Data Structures & Caching', 'core', 'Strings, Hashes, Lists, Sets, Sorted Sets, and eviction policies.', ['Cache-aside & TTL strategies', 'Sorted Sets for leaderboards/rate limits', 'Eviction policies (allkeys-lru, volatile-lru)'], ['redis-cli', 'Valkey'], 'https://redis.io/docs/latest/'),
          n('rd-msg', 'Pub/Sub, Streams & Persistence', 'rec', 'RDB vs AOF persistence, Redis Streams, and Lua/atomic ops.', ['RDB snapshots vs AOF log', 'Redis Streams consumer groups'], ['Redis Streams'], null)
        ]}
      ]
    },
    'docker': {
      title: 'Docker',
      accent: 'Roadmap',
      eyebrow: 'DOCKER',
      subtitle: 'Images · Multi-Stage Builds · Compose · Networking · Security',
      category: 'infra',
      tags: ['docker', 'containers', 'devops'],
      desc: 'Package, network, and secure containerized applications using Dockerfiles, BuildKit, and Docker Compose.',
      phases: [
        { id: 'dk-1', num: '01', title: 'Containers & Production Images', subtitle: 'Layers, multi-stage builds, volumes, and hardening.', nodes: [
          n('dk-core', 'Dockerfiles & Multi-Stage Builds', 'core', 'Layer caching, .dockerignore, minimal base images, and BuildKit.', ['Optimizing layer order & .dockerignore', 'Multi-stage builds for small images', 'Non-root USER & distroless images'], ['Docker', 'BuildKit'], 'https://docs.docker.com/get-started/'),
          n('dk-net', 'Compose, Volumes & Networking', 'core', 'Bridge networks, named volumes, healthchecks, and Trivy scanning.', ['Docker Compose services & depends_on', 'Named volumes vs bind mounts', 'Scanning images with Trivy'], ['Docker Compose', 'Trivy'], null)
        ]}
      ]
    },
    'kubernetes': {
      title: 'Kubernetes',
      accent: 'Roadmap',
      eyebrow: 'KUBERNETES',
      subtitle: 'Control Plane · Workloads · Networking · Helm · GitOps · Security',
      category: 'infra',
      tags: ['kubernetes', 'k8s', 'devops', 'cloud'],
      desc: 'Deploy, scale, network, and secure containerized workloads on Kubernetes clusters.',
      phases: [
        { id: 'k8-1', num: '01', title: 'Architecture & Workloads', subtitle: 'Pods, Deployments, Services, Ingress, and ConfigMaps.', nodes: [
          n('k8-core', 'Cluster Architecture & Pods', 'core', 'apiserver, etcd, scheduler, kubelet, Deployments, and probes.', ['Control plane vs worker nodes', 'Liveness, readiness & startup probes', 'Resource requests, limits & HPA'], ['kubectl', 'k9s', 'kind'], 'https://kubernetes.io/docs/home/'),
          n('k8-net', 'Services, Helm & Security', 'core', 'ClusterIP/Ingress, NetworkPolicies, RBAC, Helm, and ArgoCD.', ['Services, Ingress & Gateway API', 'RBAC & NetworkPolicies', 'Helm charts & ArgoCD GitOps'], ['Helm', 'ArgoCD'], null)
        ]}
      ]
    },
    'aws': {
      title: 'AWS Cloud',
      accent: 'Roadmap',
      eyebrow: 'AWS CLOUD',
      subtitle: 'IAM · VPC · EC2/ECS/Lambda · S3/RDS · CloudWatch · Well-Architected',
      category: 'infra',
      tags: ['aws', 'cloud', 'devops', 'security'],
      desc: 'Architect, secure, and automate workloads on Amazon Web Services across IAM, VPCs, compute, storage, and serverless.',
      phases: [
        { id: 'aw-1', num: '01', title: 'Core AWS Services', subtitle: 'IAM, VPC networking, compute, and managed data.', nodes: [
          n('aw-iam', 'IAM, VPC & Security', 'core', 'IAM roles/policies, VPC subnets, route tables, IGW/NAT, and SGs.', ['Least-privilege IAM & STS roles', 'Public vs private subnets & NAT', 'KMS encryption & CloudTrail'], ['AWS CLI', 'IAM'], 'https://docs.aws.amazon.com/'),
          n('aw-comp', 'Compute, Storage & Serverless', 'core', 'EC2, ECS/EKS, Lambda, S3, RDS, and DynamoDB.', ['S3 lifecycle & bucket policies', 'RDS Multi-AZ & DynamoDB', 'Lambda + API Gateway + SQS'], ['Terraform', 'CloudWatch'], null)
        ]}
      ]
    },
    'cloudflare': {
      title: 'Cloudflare',
      accent: 'Edge',
      eyebrow: 'CLOUDFLARE',
      subtitle: 'DNS · CDN · WAF · Workers · R2/D1 · Zero Trust',
      category: 'infra',
      tags: ['cloudflare', 'cloud', 'devops', 'security'],
      desc: 'Secure and accelerate apps at the edge with Cloudflare DNS, CDN caching, WAF rules, Workers, R2, and Zero Trust.',
      phases: [
        { id: 'cf-1', num: '01', title: 'Edge Security & Compute', subtitle: 'DNS, WAF, Workers, and Zero Trust tunnels.', nodes: [
          n('cf-sec', 'DNS, Caching, WAF & DDoS', 'core', 'Proxy modes, Cache Rules, Rate Limiting, and WAF.', ['Full (strict) SSL & Origin Certs', 'WAF rules & bot protection'], ['Cloudflare', 'WAF'], 'https://developers.cloudflare.com/'),
          n('cf-wrk', 'Workers, R2 & Zero Trust Tunnels', 'rec', 'Serverless edge functions, Wrangler CLI, and cloudflared.', ['Workers + KV / R2 / D1', 'cloudflared Zero Trust tunnels'], ['Wrangler', 'cloudflared'], null)
        ]}
      ]
    },
    'nginx': {
      title: 'Nginx',
      accent: 'Roadmap',
      eyebrow: 'NGINX',
      subtitle: 'Reverse Proxy · Load Balancing · TLS · Caching · Rate Limiting',
      category: 'infra',
      tags: ['nginx', 'devops', 'networking', 'web'],
      desc: 'Configure Nginx as a high-performance static web server, TLS terminator, reverse proxy, and L7 load balancer.',
      phases: [
        { id: 'nx2-1', num: '01', title: 'Proxy, TLS & Performance', subtitle: 'Server blocks, upstreams, Let\'s Encrypt, and caching.', nodes: [
          n('nx2-core', 'Server Blocks & Reverse Proxy', 'core', 'location matching, proxy_pass, headers, and upstream pools.', ['location precedence (=, ^~, ~)', 'proxy_pass & X-Forwarded-* headers'], ['Nginx', 'Certbot'], 'https://nginx.org/en/docs/'),
          n('nx2-sec', 'Load Balancing, TLS & Rate Limits', 'rec', 'TLS 1.3, limit_req_zone, gzip/brotli, and static caching.', ['limit_req_zone DDoS mitigation', 'Upstream health & keepalive'], ['Nginx', 'OpenSSL'], null)
        ]}
      ]
    },
    'terraform': {
      title: 'Terraform',
      accent: 'Roadmap',
      eyebrow: 'TERRAFORM & IAC',
      subtitle: 'HCL · State Management · Modules · Drift · OpenTofu',
      category: 'infra',
      tags: ['terraform', 'iac', 'devops', 'cloud'],
      desc: 'Provision reproducible multi-cloud infrastructure declaratively with Terraform / OpenTofu modules and remote state.',
      phases: [
        { id: 'tf-1', num: '01', title: 'HCL, State & Modules', subtitle: 'Providers, remote state locking, modules, and CI/CD.', nodes: [
          n('tf-core', 'HCL, Providers & State', 'core', 'init/plan/apply, remote backends, state locking, and workspaces.', ['Resources, data sources & variables', 'Remote state (S3/GCS) + locking', 'Detecting & resolving drift'], ['Terraform', 'OpenTofu'], 'https://developer.hashicorp.com/terraform/docs'),
          n('tf-mod', 'Modules & Automated Pipelines', 'rec', 'Reusable module design, tflint, Checkov, and PR plan previews.', ['Composing clean reusable modules', 'Policy-as-code & IaC security scanning'], ['tflint', 'Checkov'], null)
        ]}
      ]
    },
    'linux': {
      title: 'Linux',
      accent: 'Roadmap',
      eyebrow: 'LINUX',
      subtitle: 'Shell · Filesystem · Permissions · systemd · Networking · Troubleshooting',
      category: 'infra',
      tags: ['linux', 'os', 'devops', 'cybersecurity'],
      desc: 'Master the Linux command line, permissions, systemd services, networking, and kernel-level troubleshooting.',
      phases: [
        { id: 'lx-1', num: '01', title: 'CLI, Permissions & Services', subtitle: 'Filesystem hierarchy, users, systemd, and package managers.', nodes: [
          n('lx-core', 'Shell, Users & Permissions', 'core', 'FHS (/etc, /var, /proc), chmod/chown, sudo, and SSH.', ['Filesystem layout & symlinks', 'chmod, chown, SUID & sudoers', 'grep, awk, sed, find & pipes'], ['Bash', 'tmux', 'OpenSSH'], 'https://linuxjourney.com/'),
          n('lx-sys', 'systemd, Networking & Debugging', 'core', 'systemctl, journalctl, ss, nftables/ufw, and top/strace.', ['Managing services with systemd', 'Inspecting ports & sockets with ss', 'Logs & performance with journalctl/vmstat'], ['systemd', 'strace'], null)
        ]}
      ]
    },
    'git-github': {
      title: 'Git & GitHub',
      accent: 'Roadmap',
      eyebrow: 'GIT & GITHUB',
      subtitle: 'Commits · Branching · Rebasing · PRs · Actions · Security',
      category: 'infra',
      tags: ['git', 'github', 'devops', 'workflow'],
      desc: 'Go beyond git add/commit: master branching models, interactive rebase, bisect, PR reviews, and GitHub Actions.',
      phases: [
        { id: 'gt-1', num: '01', title: 'Internals & Collaboration', subtitle: 'History rewriting, conflict resolution, and CI workflows.', nodes: [
          n('gt-core', 'Branching, Merging & Rebasing', 'core', 'Branches, rebase vs merge, cherry-pick, stash, and reflog.', ['Resolving merge conflicts cleanly', 'Interactive rebase & commit hygiene', 'Recovering lost work with git reflog'], ['Git', 'gh CLI'], 'https://git-scm.com/book/en/v2'),
          n('gt-gh', 'Pull Requests & GitHub Actions', 'rec', 'Code reviews, branch protection, Dependabot, and Actions CI.', ['CODEOWNERS & branch protection', 'Automating tests with GitHub Actions'], ['GitHub Actions'], null)
        ]}
      ]
    },
    'graphql': {
      title: 'GraphQL',
      accent: 'Roadmap',
      eyebrow: 'GRAPHQL',
      subtitle: 'Schemas · Queries/Mutations · Resolvers · DataLoader · Security',
      category: 'lang',
      tags: ['graphql', 'api', 'backend', 'frontend'],
      desc: 'Design strongly-typed GraphQL schemas, solve the N+1 problem with DataLoader, and secure query depth/complexity.',
      phases: [
        { id: 'gq-1', num: '01', title: 'Schemas, Resolvers & Security', subtitle: 'SDL types, pagination, DataLoader, and rate limiting.', nodes: [
          n('gq-core', 'SDL, Queries, Mutations & Resolvers', 'core', 'Object types, interfaces, Relay cursor pagination, and errors.', ['Schema-first vs code-first design', 'Cursor pagination & union error types', 'Fixing N+1 queries with DataLoader'], ['Apollo', 'GraphQL Yoga'], 'https://graphql.org/learn/'),
          n('gq-sec', 'GraphQL Security & Caching', 'rec', 'Query depth limits, complexity analysis, and persisted queries.', ['Preventing DoS via depth/cost limits', 'Disabling introspection in prod'], ['Persisted Queries'], null)
        ]}
      ]
    },
    'design-system': {
      title: 'Design Systems',
      accent: 'Systems',
      eyebrow: 'DESIGN SYSTEMS',
      subtitle: 'Tokens · Primitives · Accessibility · Storybook · Versioning',
      category: 'frontend',
      tags: ['design-system', 'frontend', 'ux', 'accessibility'],
      desc: 'Build scalable UI component libraries with design tokens, accessible primitives, visual testing, and semantic versioning.',
      phases: [
        { id: 'ds-1', num: '01', title: 'Tokens & Accessible Components', subtitle: 'Theming, Radix/Aria primitives, Storybook, and releases.', nodes: [
          n('ds-core', 'Design Tokens & Primitives', 'core', 'Color/type/spacing tokens, dark mode, and keyboard-accessible primitives.', ['Semantic vs primitive tokens', 'WCAG contrast & focus rings', 'Building on accessible primitives'], ['CSS Variables', 'Storybook'], null),
          n('ds-ops', 'Documentation & Release Governance', 'rec', 'Visual regression testing, changelogs, and adoption metrics.', ['Chromatic / Playwright visual tests', 'Semantic versioning & migration guides'], ['Playwright', 'Changesets'], null)
        ]}
      ]
    },
    'code-review': {
      title: 'Code Review',
      accent: 'Review',
      eyebrow: 'CODE REVIEW',
      subtitle: 'Correctness · Security · Readability · Constructive Feedback · Automation',
      category: 'cs',
      tags: ['code-review', 'engineering', 'quality', 'security'],
      desc: 'Perform high-signal code reviews that catch bugs and security flaws early while keeping team velocity and morale high.',
      phases: [
        { id: 'cr-1', num: '01', title: 'Review Craft & Automation', subtitle: 'Checklists, security smells, and constructive PR etiquette.', nodes: [
          n('cr-core', 'What to Look For & PR Etiquette', 'core', 'Correctness, edge cases, concurrency, error handling, and kind tone.', ['Checking invariants, boundaries & failure modes', 'Automating style/linting so humans review logic', 'Distinguishing blockers from nitpicks'], ['GitHub PRs', 'Linters'], 'https://google.github.io/eng-practices/review/'),
          n('cr-sec', 'Security-Focused Review', 'rec', 'AuthZ checks, injection sinks, secret leaks, and dependency diffs.', ['Verifying authorization on every endpoint', 'Spotting SSRF, SQLi, XSS & path traversal'], ['Semgrep', 'git diff'], 'roadmaps/cybersecurity-roadmap.html')
        ]}
      ]
    }
  };
})();
