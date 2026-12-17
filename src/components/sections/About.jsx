import { Brain, Eye, Workflow } from "lucide-react"
import SectionHeading from "../ui/SectionHeading.jsx"
import Card from "../ui/Card.jsx"
import { profile } from "../../data/profile.js"

const brings = [
  {
    Icon: Workflow,
    title: "Agentic & Hybrid RAG with guardrails",
    body: "Multi-agent pure-Python orchestration, ChromaDB + BM25 Reciprocal Rank Fusion, chunk-ID citation verification, and prompt-injection defenses.",
  },
  {
    Icon: Brain,
    title: "Fine-tuned & quantized LLM inference",
    body: "Benchmarking base, PEFT/LoRA, and Q4_K_M GGUF models across Transformers and llama.cpp with leakage-free held-out group evaluation.",
  },
  {
    Icon: Eye,
    title: "Computer vision & forward-deployed systems",
    body: "OpenCV computational photography libraries and FastAPI microservices alongside TypeScript/Express/PostgreSQL/React platforms shipped with Docker and CI/CD.",
  },
]

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-content px-5 py-16 sm:px-8 sm:py-20">
      <SectionHeading
        label="01 — About"
        title="An engineer who treats AI as a production system, not a demo."
        description="I care about the whole path: data integrity, model trade-offs, inference latency, and reliable deployment."
      />

      <div className="mt-12 grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <div className="flex flex-col gap-5 text-pretty leading-relaxed text-muted-foreground">
          <p>
            I am a senior B.Sc. Computer Science student in the Intelligent Systems department at Alexandria University
            (2023 – 2027) and a Forward Deployed Engineer at Alosra Pharmacies, working across applied AI, machine
            learning, computer vision, and full-stack system delivery.
          </p>
          <p>
            My recent work spans a 9-agent pure-Python RAG system with bounded retries and citation verification, a
            three-backend FastAPI harness comparing base Qwen3-1.7B against LoRA and Q4_K_M GGUF quantized models on a
            leakage-free interview split, a hybrid ChromaDB + BM25 Reciprocal Rank Fusion assistant achieving 0.908
            Recall@5, and a custom OpenCV computational photography library covering entropy-driven auto-enhancement,
            4-exposure HDR, X-ray enhancement, panorama stitching, and stereo depth.
          </p>
          <p>
            In production at Alosra Pharmacies, I design and deploy operational systems end to end — including the
            AlosraTraining learning portal (TypeScript, Express 5, Prisma 6, PostgreSQL 16, React 19), an offline-first
            multi-branch ZKTeco fingerprint attendance platform with a DPAPI-hardened Python Windows Service, FastAPI
            OpenCV media microservices, and n8n RAG/workflow automations running on Linux VPS via Docker Compose and
            GitHub Actions.
          </p>
          <p>
            <span className="text-foreground">What I am focused on next:</span> AI / Machine Learning Engineering and
            Forward-Deployed AI roles where I can build, evaluate, and ship grounded LLM systems, computer vision
            pipelines, and reliable production software.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {profile.photo ? (
            <img
              src={profile.photo || "/placeholder.svg"}
              alt={`Portrait of ${profile.name}`}
              className="aspect-[4/5] w-full rounded-lg border border-border object-cover"
            />
          ) : null}

          {brings.map(({ Icon, title, body }) => (
            <Card key={title} className="p-5">
              <div className="flex items-start gap-3">
                <Icon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-sm font-semibold tracking-tight">{title}</h3>
                  <p className="text-[13px] leading-relaxed text-muted-foreground">{body}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
