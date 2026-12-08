import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { projects } from "~/data/projects";

const project = projects.find(({ id }) => id === "mgrs")!;
const subtitle = "AI-Powered Multilingual Civic Grievance Management Platform";

export const metadata: Metadata = {
  title: project.title,
  description: project.description,
};

const dataset = [
  ["Synthetic municipal grievances", "14,861"],
  ["ICMC translated grievances", "11,033"],
  ["ICMC real municipal complaints", "7,811"],
  ["Authentic Bengali civic complaints", "4,126"],
];

const results = [
  ["Category accuracy", "85.9%–93.8%"],
  ["Category macro-F1", "0.75–0.81"],
  ["Urgency macro-F1", "0.40–0.48"],
  ["Saved model size", "~1.05 GB"],
];

export default function MgrsPage() {
  return (
    <article className="mx-auto max-w-4xl px-6 pb-20 pt-12 md:pt-20">
      <Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-indigo-300 hover:text-indigo-200">
        <ArrowLeft size={16} />
        Back to Projects
      </Link>

      <header className="mt-8">
        <h1 className="text-3xl font-semibold tracking-tight text-white md:text-5xl">{project.title}</h1>
        <p className="mt-4 text-lg text-indigo-300">{subtitle}</p>
        <p className="mt-4 leading-relaxed text-zinc-300">
          Language barriers and manual triage can delay civic complaint resolution or send cases to the wrong department.
          MGRS lets citizens report issues in their preferred language and combines multilingual AI, routing rules, and
          administrative review to classify complaints, assess urgency, and estimate resolution deadlines.
        </p>
        <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {project.highlights?.map(({ label, detail }) => (
            <div key={label} className="glass rounded-lg p-4">
              <dt className="text-sm font-semibold text-white">{label}</dt>
              <dd className="mt-1 text-sm text-zinc-400">{detail}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div className="mt-12 space-y-10 leading-relaxed text-zinc-300 [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-white [&_p+p]:mt-3">
        <section>
          <h2>Model and training</h2>
          <p>
            The custom mgrs-indicbertv2-v1 model fine-tunes ai4bharat/IndicBERTv2-MLM-only for two tasks. One head
            predicts eight complaint categories and the other predicts LOW, MEDIUM, or HIGH urgency. The backbone
            has 12 encoder layers, a hidden size of 768, 12 attention heads, a feed-forward dimension of 3,072,
            and about 250,000 vocabulary tokens. It uses attention-masked mean pooling, 0.1 dropout, GELU,
            and a maximum sequence length of 128 tokens.
          </p>
          <p>
            Training first froze the backbone and warmed up the two classification heads with 8,459 trainable
            parameters. The second stage fine-tuned the full model with multi-task cross-entropy and masked
            urgency loss for samples without urgency annotations.
          </p>
        </section>

        <section>
          <h2>Dataset and evaluation</h2>
          <p>
            Data preparation included multilingual text cleanup, Hinglish normalization, label preparation,
            tokenization, and attention masking.
          </p>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <table className="w-full self-start text-left text-sm">
              <thead><tr><th scope="col">Dataset source</th><th scope="col" className="text-right">Records</th></tr></thead>
              <tbody>
                {dataset.map(([source, count]) => (
                  <tr key={source} className="border-t border-white/10">
                    <th scope="row" className="py-2 font-normal">{source}</th>
                    <td className="py-2 text-right tabular-nums">{count}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot><tr className="border-t border-white/10 font-semibold"><th scope="row" className="py-2">Total</th><td className="py-2 text-right">37,831</td></tr></tfoot>
            </table>
            <table className="w-full self-start text-left text-sm">
              <thead><tr><th scope="col">Evaluation metric</th><th scope="col" className="text-right">Result</th></tr></thead>
              <tbody>
                {results.map(([metric, result]) => (
                  <tr key={metric} className="border-t border-white/10">
                    <th scope="row" className="py-2 font-normal">{metric}</th>
                    <td className="py-2 text-right tabular-nums">{result}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2>Multilingual processing and emergency escalation</h2>
          <p>
            The platform supports English, Hindi, Bengali, Tamil, Telugu, Marathi, Gujarati, Kannada, Malayalam,
            Punjabi, and Hinglish. It combines Unicode script detection, statistical n-gram language detection,
            Hindi–Marathi disambiguation, and phonetic and spelling normalization for Hinglish.
          </p>
          <p>
            Translation starts with Google Cloud Translation, falls back to MyMemory, then uses the local Meta
            NLLB-200 Distilled 600M model for offline translation. Given the lower urgency macro-F1, deterministic
            rules can escalate hazards such as exposed electrical infrastructure, prolonged water outages, and
            accidents to HIGH priority. Rules also validate categories, route complaints, and calculate SLA deadlines.
          </p>
        </section>

        <section>
          <h2>Four-service architecture</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>React, TypeScript, Tailwind CSS, and Vite power the citizen and administrator portals.</li>
            <li>Node.js and Express provide REST APIs for authentication, uploads, and grievance management.</li>
            <li>Python and FastAPI serve language detection, translation, PyTorch inference, and rule validation.</li>
            <li>PostgreSQL 16 and Prisma store complaints, status changes, assignments, and audit history.</li>
          </ul>
          <p className="mt-3">
            Docker Compose orchestrates the services. Health checks monitor the AI service and allow the application
            to degrade gracefully during outages.
          </p>
        </section>

        <section>
          <h2>Citizen and administrator workflows</h2>
          <p>
            Citizens register, submit complaints with photos and location details, and receive a tracking ID and an
            estimated deadline. They can follow status changes and notifications from their dashboard.
          </p>
          <p>
            Administrators can filter by department, category, or urgency, monitor SLA breaches, and reassign cases
            to departments or officers. They can compare original and translated text, inspect AI confidence scores,
            and correct predictions. The system logs administrative actions for review.
          </p>
          <p>
            Role-based access protects citizen and administrator routes. Authentication uses JWTs in HTTP-only
            cookies and bcrypt password hashing. Helmet security headers, rate limiting, CORS configuration,
            and relational database constraints support API and data integrity.
          </p>
        </section>

        <section>
          <h2>Impact and future enhancements</h2>
          <p>
            MGRS makes civic complaint submission accessible in more languages and automates the initial triage
            that administrators would otherwise perform manually. Planned enhancements include voice submissions,
            WhatsApp and Telegram bots, GIS complaint heatmaps, semantic duplicate detection, and model
            improvements informed by administrator feedback.
          </p>
        </section>
      </div>
    </article>
  );
}
