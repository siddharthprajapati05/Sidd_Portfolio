import type { Metadata } from "next";
import { CaseStudy } from "~/components/universe/CaseStudy";
import { projects } from "~/data/projects";

const project = projects.find(({ id }) => id === "lexarag")!;

export const metadata: Metadata = {
  title: project.title,
  description: project.description,
};

const configuration = [
  ["Source limits", "3 news URLs and 3 PDFs per session"],
  ["Chunk size and overlap", "500 characters with 100 characters of overlap (20%)"],
  ["Embedding model", "sentence-transformers/all-mpnet-base-v2"],
  ["Embedding dimensions", "768"],
  ["Vector retrieval", "FAISS semantic similarity search, top 5 chunks"],
  ["Generation model", "Google Gemini 2.5 Flash"],
  ["Temperature", "0.1"],
];

const modules = [
  ["main.py", "Streamlit interface, source submission, chat, session state, and application orchestration"],
  ["config.py", "Model registry, embedding settings, retrieval parameters, and source limits"],
  ["core/document_processor.py", "Web ingestion, PDF text extraction, source metadata, and text chunking"],
  ["core/llm_manager.py", "Gemini initialization, prompt construction, and LangChain RAG orchestration"],
  ["core/vector_store.py", "FAISS index creation, embedding storage, similarity search, and index lifecycle"],
];

export default function LexaRagPage() {
  return (
    <CaseStudy
      project={project}
      subtitle={<>
          Intelligent Document Analysis and Conversational Question Answering using Retrieval-Augmented Generation
        </>}
      introduction={<>
          Comparing articles and reports by hand takes time, and a general-purpose language model may lack access
          to the documents a researcher wants to verify. LexaRAG builds a searchable index from the sources
          supplied for each session, then retrieves relevant passages before generating an answer.
        </>}
    >
        <section data-entrance>
          <h2>Document ingestion and indexing</h2>
          <p>
            LangChain document loaders extract web article text, and PyPDF extracts machine-readable text from
            uploaded documents. The pipeline preserves source metadata and splits the combined text into
            overlapping chunks to retain context at chunk boundaries. A pretrained MPNet sentence transformer
            embeds each chunk, and FAISS indexes the vectors alongside their text and source metadata. New
            documents can be indexed as needed without retraining the language model.
          </p>
        </section>

        <section data-entrance>
          <h2>Semantic retrieval and answer generation</h2>
          <p>
            LexaRAG embeds the user question with the same model used for document chunks. FAISS retrieves the
            five closest chunks by semantic similarity, so the question can use different wording from the source.
            LangChain combines the retrieved text, question, and chat history in the prompt for Gemini 2.5 Flash.
            A temperature of 0.1 limits response variability.
          </p>
          <p>
            Answers include references to original article URLs or uploaded PDFs, letting readers check claims
            against the material retrieved for the answer. Session history supports follow-up questions, including
            comparisons across multiple articles or documents.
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
          <h2>Python application architecture</h2>
          <p>
            The dark-themed Streamlit interface brings source entry, PDF uploads, document processing, chat
            history, and citations into one workspace. API credentials are configured through environment variables.
            The Python modules separate the interface from document processing, indexing, and model setup.
          </p>
          <dl className="mt-4 divide-y divide-white/10 text-sm">
            {modules.map(([file, responsibility]) => (
              <div key={file} className="grid gap-1 py-3 sm:grid-cols-[14rem_1fr] sm:gap-4">
                <dt className="break-words font-mono text-indigo-300">{file}</dt>
                <dd>{responsibility}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section data-entrance>
          <h2>Applications and future work</h2>
          <p>
            The same workflow supports news research, literature review, report comparison, and multi-document
            summarization. Planned retrieval experiments include BM25 hybrid search, cross-encoder reranking,
            query rewriting, and multi-query retrieval. RAGAS evaluation and precision, recall, and faithfulness
            benchmarks would help measure their effect.
          </p>
          <p>
            Other planned work includes LangGraph orchestration, persistent vector storage, OCR for scanned PDFs,
            streaming responses, and a containerized FastAPI backend.
          </p>
        </section>
    </CaseStudy>
  );
}
