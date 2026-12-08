import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowDown, Github } from "lucide-react";
import { projects } from "~/data/projects";

const project = projects.find(({ id }) => id === "retail-analytics")!;

export const metadata: Metadata = {
  title: project.title,
  description: project.description,
};

const queryFlow = [
  ["Streamlit dashboard", "Accepts a business question in plain English and shows the schema, generated SQL, and results."],
  ["Gemini 2.0 Flash", "Uses the database schema to generate SQL from the question. The pipeline uses a pretrained model."],
  ["SQL validation and execution", "Blocks write operations and executes approved queries via psycopg2 in read-only mode with a 10-second timeout."],
  ["PostgreSQL 15", "Queries eight relational tables in a Docker container with a persistent volume."],
  ["Results and recommendations", "Returns analytical results to Streamlit and uses Gemini to summarize findings and suggest next steps."],
];

export default function RetailAnalyticsPage() {
  return (
    <article className="mx-auto max-w-4xl px-6 pb-20 pt-12 md:pt-20">
      <div className="flex flex-wrap gap-5 text-sm text-indigo-300">
        <Link href="/#projects" className="inline-flex items-center gap-2 hover:text-indigo-200">
          <ArrowLeft size={16} />
          Back to Projects
        </Link>
        <a href={project.githubUrl} className="inline-flex items-center gap-2 hover:text-indigo-200">
          <Github size={16} />
          View code on GitHub
        </a>
      </div>

      <header className="mt-8">
        <h1 className="text-3xl font-semibold tracking-tight text-white md:text-5xl">{project.title}</h1>
        <p className="mt-4 text-lg text-indigo-300">AI-Powered Business Analytics and SQL Performance Optimization Platform</p>
        <p className="mt-4 leading-relaxed text-zinc-300">{project.description}</p>
      </header>

      <div className="mt-12 space-y-10 leading-relaxed text-zinc-300 [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-white">
        <section>
          <h2>System architecture</h2>
          <ol className="grid gap-3" aria-label="Text-to-SQL query flow">
            {queryFlow.map(([stage, description], index) => (
              <li key={stage}>
                {index > 0 && <ArrowDown aria-hidden="true" size={18} className="mx-auto mb-3 text-indigo-300" />}
                <div className="glass rounded-lg p-4">
                  <h3 className="font-semibold text-white">{stage}</h3>
                  <p className="mt-1 text-sm">{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2>Dataset and ingestion</h2>
          <p>
            The Olist Brazilian E-commerce Dataset contains approximately 100,000 orders. A Pandas-based ETL
            pipeline ingests the source CSVs into PostgreSQL. Faker generates synthetic data to scale the
            database to more than 10 million rows for performance testing.
          </p>
        </section>

        <section>
          <h2>SQL performance engineering</h2>
          <p>
            The project compares query plans and execution times before and after adding B-tree and composite
            indexes and monthly range partitioning. EXPLAIN ANALYZE shows where indexes are used and whether
            date filters prune irrelevant partitions. Plotly visualizes the benchmark comparisons.
          </p>
        </section>

        <section>
          <h2>Retail analytics</h2>
          <p>
            The dashboard supports questions about monthly revenue, top sellers, customer lifetime value,
            repeat purchase rates, delivery times by state, and revenue trends by product category.
            An interactive SQL terminal and schema explorer let users inspect queries and understand the data
            behind the recommendations.
          </p>
        </section>
      </div>
    </article>
  );
}
