import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Github } from "lucide-react";
import { projects } from "~/data/projects";

const project = projects.find(({ id }) => id === "ziva")!;

export const metadata: Metadata = {
  title: project.title,
  description: project.description,
};

const formats = [
  ["9:16", "Instagram Reels, YouTube Shorts, and vertical ads"],
  ["16:9", "YouTube videos and landscape ads"],
  ["1:1", "Instagram feed posts and square product ads"],
];

const apiGroups = [
  ["User · 4", "Retrieve credits, list the authenticated user’s projects, fetch project details, and toggle publication."],
  ["Projects · 4", "Generate an image for a new project, generate video from an existing project, list published projects, and delete a project."],
  ["Authentication · 1", "Receive Clerk webhook events and synchronize user data with PostgreSQL."],
];

export default function ZivaPage() {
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
        <p className="mt-4 text-lg text-indigo-300">AI-Powered Product Advertisement Image and Video Generation Platform</p>
        <p className="mt-4 leading-relaxed text-zinc-300">
          Ziva helps small businesses, creators, and marketers turn product photos and creative directions
          into ad images and short videos for social media. The full-stack SaaS combines multimodal generation,
          credit-based usage, and cloud media management in one workflow.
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
          <h2>Multimodal generation workflow</h2>
          <ol className="list-decimal space-y-2 pl-5">
            <li>Sign in with Clerk, upload product reference photos, and enter a product name, description, and creative prompt.</li>
            <li>Select an aspect ratio. The Express backend authenticates the request, processes uploads with Multer, and handles generation credits.</li>
            <li>Send the reference photos, text, and aspect ratio to Google GenAI. Upload the generated image to Cloudinary and record its URL on the project.</li>
            <li>Use the generated image as the visual reference for a short video. Upload the resulting video to Cloudinary and link it to the same project.</li>
          </ol>
          <p className="mt-3">
            Ziva uses pretrained capabilities through the Google GenAI API. Product photos and prompts guide generation
            at inference time. New projects default to a 9:16 aspect ratio and a five-second target video duration.
          </p>
          <dl className="mt-4 grid gap-3 sm:grid-cols-3">
            {formats.map(([ratio, use]) => (
              <div key={ratio} className="glass rounded-lg p-3 text-sm">
                <dt className="font-semibold text-white">{ratio}</dt>
                <dd className="mt-1">{use}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <h2>Authentication, credits, and project management</h2>
          <p>
            Clerk provides registration, sign-in, and session management. The Express API verifies authenticated
            requests, and a dedicated webhook synchronizes Clerk users with PostgreSQL. Each new user starts with
            20 credits, and the backend deducts credits for generation operations.
          </p>
          <p>
            The dashboard displays each user’s credit balance, projects, generation status, and errors. Users can
            view and download media, delete projects, and choose which ads to share. A public endpoint serves the
            community gallery using each project’s publication flag.
          </p>
        </section>

        <section>
          <h2>Full-stack and cloud architecture</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>React 19, Vite, and TypeScript power the generator, results, dashboard, gallery, and pricing pages. The responsive interface uses Tailwind CSS, Framer Motion, and Lenis.</li>
            <li>Node.js and Express 5 separate controllers, routes, authentication middleware, and service configuration. Prisma handles typed queries, schema changes, and migrations.</li>
            <li>PostgreSQL models a one-to-many User–Project relationship with cascade deletion. It stores credit balances, project metadata, media URLs, publication status, and generation errors.</li>
            <li>Cloudinary stores uploaded photos and generated media. Sentry tracks application errors, while project-level error fields expose failures in the dashboard.</li>
          </ul>
          <p className="mt-3">Environment variables configure API credentials, authentication secrets, database access, and cloud services.</p>
        </section>

        <section>
          <h2>REST API</h2>
          <dl className="grid gap-3 sm:grid-cols-3">
            {apiGroups.map(([label, operations]) => (
              <div key={label} className="glass rounded-lg p-4 text-sm">
                <dt className="font-semibold text-white">{label}</dt>
                <dd className="mt-1">{operations}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <h2>Potential applications and future work</h2>
          <p>
            Ziva supports e-commerce promotions, product launches, and social ad campaigns. Planned SaaS work
            includes credit purchases and subscriptions, Redis and BullMQ generation queues, live progress updates,
            and usage and cost analytics.
          </p>
          <p>
            Planned creative features include brand templates, scripts, captions, voiceovers, multi-scene videos,
            and social publishing. Other planned work includes media quality evaluation, Docker deployment, and CI/CD.
          </p>
        </section>
      </div>
    </article>
  );
}
