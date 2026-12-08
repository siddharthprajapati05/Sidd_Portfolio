import type { Metadata } from "next";
import { CaseStudy, DataBars } from "~/components/universe/CaseStudy";
import { projects } from "~/data/projects";

const project = projects.find(({ id }) => id === "ocr-doc-extractor")!;

export const metadata: Metadata = {
  title: project.title,
  description: project.description,
};

const splits = [
  ["Training", "3,000", "Low and medium (3% and 8%)"],
  ["Validation", "200", "Medium (8%)"],
  ["Out-of-distribution test", "200", "High (18%)"],
];

const configuration = [
  ["Base model", "Qwen/Qwen2.5-1.5B-Instruct"],
  ["LoRA rank and alpha", "16 and 32"],
  ["Quantization", "4-bit NF4 with double quantization"],
  ["Training", "TRL SFTTrainer with completion-only loss"],
  ["Prompt format", "Qwen ChatML"],
  ["Inference", "Greedy decoding"],
  ["Training hardware", "NVIDIA Tesla T4"],
];

const evaluations = [
  {
    title: "Validation results · Medium noise",
    rows: [
      ["JSON validity", "100.0%", "100.0%"],
      ["Name accuracy", "91.0%", "100.0%"],
      ["Date of birth accuracy", "78.5%", "99.0%"],
      ["ID number accuracy", "71.5%", "95.0%"],
      ["Address accuracy", "33.0%", "97.5%"],
      ["Full-record exact match", "15.0%", "92.0%"],
    ],
  },
  {
    title: "Out-of-distribution results · High noise",
    rows: [
      ["JSON validity", "100.0%", "100.0%"],
      ["Name accuracy", "82.5%", "100.0%"],
      ["Date of birth accuracy", "57.0%", "97.5%"],
      ["ID number accuracy", "55.0%", "83.0%"],
      ["Address accuracy", "23.5%", "97.0%"],
      ["Full-record exact match", "7.5%", "78.5%"],
    ],
  },
];

export default function DocumentExtractorPage() {
  return (
    <CaseStudy
      project={project}
      subtitle={<>
          OCR-Robust Structured Information Extraction using Qwen2.5 and QLoRA
        </>}
      introduction={<>
          OCR errors such as swapped characters, corrupted labels, and inconsistent field ordering make fixed
          extraction rules brittle. This project uses a fine-tuned language model to correct those errors and
          return JSON with a full name, date of birth in YYYY-MM-DD format, alphanumeric ID number, and address.
        </>}
    >
        <section data-entrance>
          <h2>Synthetic dataset and OCR noise</h2>
          <p>
            The generator renders synthetic Indian names, dates of birth, identification numbers, and addresses
            into document-style text. It corrupts the rendered text with lookalike substitutions such as O/0 and
            I/1/l, casing changes, irregular whitespace, damaged labels, and shuffled fields. The clean record
            supplies the ground-truth JSON. High-noise samples were held out from training.
          </p>
          <table className="mt-4 w-full text-left text-sm">
            <thead>
              <tr>
                <th scope="col" className="pr-3">Split</th>
                <th scope="col" className="pr-3 text-right">Samples</th>
                <th scope="col">Noise and approximate character error rate</th>
              </tr>
            </thead>
            <tbody>
              {splits.map(([split, count, noise]) => (
                <tr key={split} className="border-t border-white/10 align-top">
                  <th scope="row" className="py-2 pr-3 font-normal">{split}</th>
                  <td className="py-2 pr-3 text-right tabular-nums">{count}</td>
                  <td className="py-2">{noise}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section data-entrance>
          <h2>Model and fine-tuning</h2>
          <p>
            QLoRA keeps the decoder-only Qwen2.5 backbone frozen in 4-bit NF4 and updates only the PEFT
            adapters. The training pipeline uses synthetic OCR and JSON pairs formatted as ChatML conversations.
            Completion-only masking excludes system instructions and OCR input from the loss so that only
            assistant response tokens contribute to training.
          </p>
          <dl className="mt-4 grid gap-3 sm:grid-cols-2">
            {configuration.map(([label, value]) => (
              <div key={label} className="glass rounded-lg p-3 text-sm">
                <dt className="font-semibold text-white">{label}</dt>
                <dd className="mt-1 break-words">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section data-entrance>
          <h2>Evaluation against the zero-shot model</h2>
          <p>
            Both models were evaluated on 200 medium-noise validation records and 200 held-out high-noise
            records. Exact match requires all four extracted fields to match the ground truth. Fine-tuning
            improved exact match by 77 percentage points on validation and 71 percentage points on the
            high-noise test set. Both models produced valid JSON on both splits.
          </p>
          <DataBars
            title="Full-record exact match"
            max={100}
            unit="%"
            rows={evaluations.flatMap(({ title, rows }) => {
              const [, baseline, fineTuned] = rows[rows.length - 1];
              return [
                { label: `${title} / zero-shot`, value: parseFloat(baseline), display: baseline },
                { label: `${title} / fine-tuned`, value: parseFloat(fineTuned), display: fineTuned },
              ];
            })}
          />
          <div className="mt-5 grid gap-6 lg:grid-cols-2">
            {evaluations.map(({ title, rows }) => (
              <table key={title} className="w-full self-start text-left text-sm">
                <caption className="mb-2 text-left font-semibold text-white">{title}</caption>
                <thead>
                  <tr>
                    <th scope="col" className="pr-2">Metric</th>
                    <th scope="col" className="pr-2 text-right">Zero-shot</th>
                    <th scope="col" className="text-right">Fine-tuned</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map(([metric, baseline, fineTuned]) => (
                    <tr key={metric} className="group border-t border-white/10 last:font-semibold">
                      <th scope="row" className="py-2 pr-2 font-normal group-last:font-semibold">{metric}</th>
                      <td className="py-2 pr-2 text-right tabular-nums">{baseline}</td>
                      <td className="py-2 text-right tabular-nums">{fineTuned}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ))}
          </div>
        </section>

        <section data-entrance>
          <h2>Tooling and reusable artifacts</h2>
          <p>
            The Python pipeline uses PyTorch, Hugging Face Transformers, Accelerate, PEFT, TRL, and
            BitsAndBytes. Training ran in a Kaggle notebook on an NVIDIA Tesla T4 with CUDA. The saved
            artifacts include the LoRA configuration, adapter weights in SafeTensors format, and tokenizer
            files. The adapter loads alongside the original Qwen model for reuse.
          </p>
        </section>

        <section data-entrance>
          <h2>Applications and next steps</h2>
          <p>
            The structured output can support OCR post-processing, document digitization, onboarding, and
            data entry. Planned work includes evaluation on real OCR outputs, image-to-text integration
            with Tesseract, EasyOCR, or PaddleOCR, and a Dockerized FastAPI inference service. Other planned
            additions include confidence-based human review, schema-constrained JSON, and support for
            more document types and regional languages.
          </p>
        </section>
    </CaseStudy>
  );
}
