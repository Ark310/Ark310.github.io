window.SHOWCASE = {
 "projects": [
  {
   "repo": "clearscreen",
   "title": "ClearScreen (pseudonym)",
   "category": "ai",
   "tagline": "The production-ready version of my BLNS sanctions-screening RAG R&D: a client-facing API with deterministic match scoring, similar-case search and a per-record AI review fact-checked by Python, on AWS EC2 behind Cloudflare.",
   "why": "Screening analysts were clearing the same false-positive alerts again and again: the same customer against the same listing, already cleared before with a written reason. My BLNS RAG R&D showed that deterministic checks plus a tightly checked AI review could reuse those past decisions safely, so I turned it into a product that clients can call, with each client's data kept separate.",
   "impact": [
    "In production with clients on AWS EC2 behind Cloudflare: 9 releases (1.0.0 → 1.5.0) in 9 days, installed with one click on Windows Server.",
    "Exact repeats and clear non-matches are decided in well under a second, with no AI. Anything uncertain goes to a human (REVIEW), never to an automatic clear.",
    "84 pytest test functions plus an end-to-end smoke test. The demo rehearsal on 1.3.0 gave 38 of 38 expected results for the deterministic groups and the security checks. The R&D flow it grew from got 26 of 26 decisions right, with 0 false clears, against 19,992 whitelisted records."
   ],
   "metrics": [
    "9 releases in 9 days",
    "0 false clears in R&D flow test",
    "84 tests"
   ],
   "stack": [
    "Python",
    "FastAPI",
    "SQL Server",
    "bge-m3",
    "Hosted LLM (configurable)",
    "Caddy",
    "Cloudflare",
    "AWS EC2",
    "AWS"
   ],
   "fork": false,
   "upstream": null,
   "external": false,
   "dates": {
    "start": "2026-11",
    "end": "2026-11"
   },
   "tests": 84,
   "commits": 32,
   "related": [
    "blns-sanctions-screening-rag",
    "blns-api-bridge",
    "local-llm-setup"
   ],
   "cards": {
    "home": {
     "problem": "Analysts kept re-clearing the same false-positive sanctions alerts, already cleared before with a written reason.",
     "stat": "9 releases in 9 days",
     "statLabel": "in production with clients on AWS EC2, behind Cloudflare"
    },
    "hub": {
     "tagline": "The production-ready version of my BLNS sanctions-screening RAG R&D: a client-facing API with deterministic match scoring, similar-case search and a per-record AI review fact-checked by Python.",
     "highlight": "In production with clients: repeat and clear non-match alerts are cleared automatically and everything uncertain goes to an analyst. 9 releases in 9 days.",
     "stack": [
      "Python",
      "FastAPI",
      "SQL Server",
      "AWS",
      "Cloudflare"
     ],
     "note": "pseudonym"
    },
    "profile": {
     "title": "ClearScreen",
     "note": "pseudonym",
     "highlight": "In production with clients: repeat and clear non-match alerts are cleared automatically and everything uncertain goes to an analyst. 9 releases in 9 days.",
     "stack": [
      "Python",
      "FastAPI",
      "SQL Server",
      "AWS",
      "Cloudflare"
     ]
    }
   },
   "hubFeature": {
    "subtitle": "production screening-alert API",
    "body": "The production-ready version of my [BLNS sanctions-screening RAG R&D](https://github.com/Ark310/blns-sanctions-screening-rag). An official product, **in production with clients**, that auto-clears repeat and clearly non-matching sanctions-screening alerts and has an AI, **fact-checked by Python**, decide whether an analyst's earlier whitelisting reason still holds. Everything uncertain goes to a human. It is a multi-client FastAPI + SQL Server service on **AWS EC2 behind Cloudflare**, with a one-click hardened Windows installer (hash-pinned dependencies, DPAPI-encrypted secrets, only port 443 open), an Admin app, four guides and **9 releases in 9 days**. *ClearScreen is a pseudonym; the product's real name is withheld for confidentiality.*",
    "highlight": "Repeat and clear non-match alerts are cleared automatically with a full reason trail, so analysts only review what is genuinely uncertain.",
    "stack": [
     "Python",
     "FastAPI",
     "SQL Server",
     "bge-m3",
     "configurable hosted LLM",
     "Caddy",
     "Cloudflare",
     "AWS EC2",
     "PowerShell installer"
    ]
   }
  },
  {
   "repo": "enterprise-knowledge-platform",
   "title": "Enterprise Knowledge Platform",
   "category": "ai",
   "tagline": "Verified ingestion → pgvector hybrid retrieval → an Assistant plus an independent Verifier with byte-exact citations, plus the enterprise platform design (portal, SSO, ReadMe.io).",
   "why": "Support answers about a complex financial product were only as good as whoever happened to remember them, and the knowledge was scattered across a help site, API docs, shared folders and training recordings. Generic AI answers sounded confident even when they were wrong for a given release. I wanted a system that answers only from the sources, proves every citation, and says plainly what it could not confirm.",
   "impact": [
    "Built a verified offline copy of the help site that the POCs ingest: 1,743 of 1,743 articles, 0 missing in the final audit, plus 835 API reference pages captured by a scraper that is unable to send requests to the API it documents.",
    "Shipped 23 POC releases and hotfixes in under two weeks (Oct 28 – Nov 10). The last release, v0.027, passes 162 Python tests, 74 host checks and 8 PostgreSQL integration checks with a 0-warning build. These tests cover wiring, validation and recovery; there are no live answer-accuracy numbers.",
    "Turned the POCs into a reviewed enterprise design: support-portal integration, SSO/tenant separation, client-facing self-service and ReadMe.io publishing are **designed, not built**. Independent Claude and Gemini reviews of the 59-table production schema shaped it."
   ],
   "metrics": [
    "23 releases",
    "162 + 74 + 8 checks",
    "1,743 articles verified"
   ],
   "stack": [
    "C#/.NET 10",
    "ASP.NET Core",
    "Python",
    "PostgreSQL",
    "pgvector",
    "Ollama",
    "Codex",
    "Playwright"
   ],
   "fork": false,
   "upstream": null,
   "external": false,
   "dates": {
    "start": "2026-10",
    "end": "2026-11"
   },
   "tests": 162,
   "commits": 36,
   "related": [
    "knowledge-base-assistant",
    "confluence-to-guide-converter",
    "video-transcriber"
   ],
   "cards": {
    "home": {
     "problem": "Support answers about a complex financial product depended on whoever remembered them, and generic AI sounded sure even when it was wrong.",
     "stat": "1,743 articles verified",
     "statLabel": "0 missing in the final audit, and every answer cites its source byte for byte"
    },
    "hub": {
     "tagline": "Verified ingestion → pgvector hybrid retrieval → Assistant plus independent Verifier with byte-exact citations, plus the enterprise platform design (portal, SSO, ReadMe.io).",
     "highlight": "Two working POCs (documentation gap analysis and verified Q&A) through 20+ releases, each with a verification ledger.",
     "stack": [
      ".NET 10",
      "Python",
      "PostgreSQL/pgvector",
      "Ollama",
      "Codex"
     ]
    },
    "profile": {
     "tagline": "Verified ingestion → pgvector hybrid retrieval → an Assistant plus an independent Verifier with byte-exact citations, plus the design for portal, SSO and client-facing rollout.",
     "highlight": "Answers are only published when every claim is backed by a cited excerpt; 20+ releases in two weeks, each with a verification ledger.",
     "stack": [
      ".NET 10",
      "Python",
      "PostgreSQL + pgvector",
      "Ollama",
      "Codex"
     ]
    }
   },
   "hubFeature": {
    "subtitle": "evidence-checked product knowledge",
    "body": "The enterprise evolution of the Knowledge Base Assistant. A verified KB-site and API-docs scraper feeds **two local AI POCs**: documentation **gap analysis** over training recordings, and **cited Q&A** where an Assistant answers and an **independent Verifier** checks every claim against byte-exact excerpts. It runs on .NET 10 + Python with **PostgreSQL/pgvector** (halfvec HNSW + rerank + keyword + stemming), Ollama embeddings and sandboxed Codex agents, through 20+ versioned releases in two weeks. The repo also carries the design for the **API-first enterprise platform**: support-portal integration, SSO, client- and internal-facing audiences, tenant separation and ReadMe.io publishing (designed, not yet built).",
    "highlight": "Answers are only published when every claim is backed by a cited excerpt, which is the bar for putting AI in front of clients.",
    "stack": [
     "C#/.NET 10",
     "ASP.NET Core",
     "Python",
     "PostgreSQL + pgvector",
     "Ollama",
     "Codex",
     "Playwright",
     "162 Python tests per release"
    ]
   }
  },
  {
   "repo": "knowledge-base-assistant",
   "title": "Knowledge Base Assistant",
   "category": "ai",
   "tagline": "Scraper → markdown library → hybrid-RAG desktop chatbot with verified citations and an on-prem LLM option. Continued in Enterprise Knowledge Platform.",
   "why": "A support team's product knowledge was split between a Confluence help site (40+ spaces, five product lines) and years of fixes buried in support-ticket resolutions. Answering one customer question meant searching both by hand.",
   "impact": [
    "One desktop assistant answers from both the help site and past ticket resolutions, with clickable citations that are verified before they are shown.",
    "A measured retrieval overhaul lifted recall@8 from 0.816 to 0.920, and the trade-off against a 10× slower reranker was decided on data, not guesswork.",
    "Ticket context is PII-redacted before it reaches any model, and an on-prem model option keeps confidential questions on the local network.",
    "Grew from a release-notes scraper into two shipped apps over about 360 commits in six weeks."
   ],
   "metrics": [
    "recall@8 0.816 → 0.920",
    "812 tests",
    "~360 commits",
    "19+ design specs"
   ],
   "stack": [
    "Python",
    "Playwright",
    "ChromaDB",
    "BM25/RRF",
    "CrossEncoder",
    "PySide6",
    "Claude",
    "Ollama"
   ],
   "fork": false,
   "upstream": null,
   "external": false,
   "dates": {
    "start": "2026-06",
    "end": "2026-07"
   },
   "tests": 812,
   "commits": 341,
   "related": [
    "blns-sanctions-screening-rag",
    "local-llm-setup",
    "enhancement-spec-generator"
   ],
   "cards": {
    "hub": {
     "tagline": "Scraper → markdown library → hybrid-RAG desktop chatbot with verified citations and an on-prem LLM option (continued in enterprise-knowledge-platform)."
    },
    "profile": {
     "tagline": "Scraper → markdown library → hybrid-RAG desktop chatbot with verified citations and an on-prem LLM option."
    }
   },
   "hubFeature": {
    "subtitle": "Scrape → Index → Chat, fully local",
    "body": "A Confluence and support-ticket scraper feeding a **hybrid-RAG desktop assistant**: ChromaDB vector search + BM25 with reciprocal-rank fusion, CrossEncoder reranking, **verified clickable citations**, PII-redacted ticket context, and a choice of Claude, ChatGPT or an **on-prem Ollama model** running on a local GPU. It grew over about 360 commits, from a scraper to v3 \"KB Guru\", including a measured retrieval overhaul (recall@8 0.816 → 0.920).",
    "highlight": "One assistant now answers from both the help site and years of ticket resolutions that used to be searched by hand.",
    "stack": [
     "Python",
     "Playwright",
     "ChromaDB",
     "BM25/RRF",
     "CrossEncoder",
     "PySide6",
     "Claude",
     "Ollama",
     "pytest (812 tests)"
    ]
   }
  },
  {
   "repo": "blns-sanctions-screening-rag",
   "title": "BLNS: Sanctions Screening R&D",
   "category": "ai",
   "tagline": "The RAG R&D that became ClearScreen: fine-tune → RAG → deterministic gates → fact-checked AI review, with measured results at every step.",
   "why": "Screening engines return mostly false-positive name matches, and every one still has to be adjudicated by a compliance analyst. The data is confidential, so the first design kept everything on one machine, and every later change had to prove itself with measured tests.",
   "impact": [
    "Turns a manual queue into an advisory pipeline that recommends FLAG, REVIEW or CLEAR with cited precedents from about 1,271 historical analyst decisions. The analyst always decides.",
    "The original pipeline runs entirely on one Windows machine with an 8 GB consumer GPU, with no cloud calls.",
    "Safety gates make sure a weak match is never auto-cleared and a failure on one alert never sinks a batch.",
    "Pivoted from a QLoRA fine-tune that hallucinated audit claims to a grounded RAG + deterministic-scoring design, which scored 48/50 on the constructed evaluation set.",
    "Three more months of measured iterations after the RAG pivot (0.27 s/row deterministic gates, 84% leave-one-out agreement, a 6-model bake-off) became [ClearScreen](https://github.com/Ark310/clearscreen), its production-ready version."
   ],
   "metrics": [
    "48/50 on eval set",
    "0.27 s/row gates",
    "727 tests",
    "→ ClearScreen"
   ],
   "stack": [
    "Python",
    "FastAPI",
    "Ollama",
    "Groq",
    "ChromaDB",
    "SQLite",
    "rapidfuzz",
    ".NET 8"
   ],
   "fork": false,
   "upstream": null,
   "external": false,
   "dates": {
    "start": "2026-07",
    "end": "2026-10"
   },
   "tests": 727,
   "commits": 168,
   "related": [
    "clearscreen",
    "blns-api-bridge",
    "local-llm-setup"
   ],
   "cards": {
    "hub": {
     "highlight": "Four months of measured experiments (0.27 s/row gates, 84% leave-one-out agreement, a 6-model bake-off) that became ClearScreen, its production-ready version.",
     "stack": [
      "Python",
      "FastAPI",
      "Ollama",
      "Groq",
      "ChromaDB"
     ]
    },
    "profile": {
     "note": "the RAG R&D that became ClearScreen",
     "tagline": "fine-tune → RAG → deterministic gates → fact-checked AI review, with measured results at every step.",
     "highlight": "Four months of measured experiments (0.27 s/row gates, 84% leave-one-out agreement, a 6-model bake-off) that became ClearScreen, its production-ready version.",
     "stack": [
      "Python",
      "Ollama",
      "ChromaDB",
      "FastAPI",
      ".NET 8"
     ]
    }
   },
   "hubFeature": {
    "subtitle": "fine-tune → RAG → fact-checked AI review, measured at every step",
    "body": "An offline assistant that adjudicates sanctions-screening alerts and recommends **FLAG / REVIEW / CLEAR** with deterministic evidence, cited analyst precedents and a confidence score. The analyst always decides. It began as a **QLoRA fine-tuning prototype** (Qwen 2.5 3B/7B → GGUF → Ollama); after evaluation it was **re-architected as RAG** over past decisions, with OFAC-style Jaro-Winkler name scoring done in code. Then came three months of measured iterations: deterministic gates (0.27 s/row with no LLM errors), reuse of the team's past decisions (84% leave-one-out agreement), a 6-model bake-off and a whitelist-driven AI review. That work became **[ClearScreen](https://github.com/Ark310/clearscreen)**, its production-ready version. The [journey](https://github.com/Ark310/blns-sanctions-screening-rag/blob/main/docs/JOURNEY.md) is documented step by step.",
    "highlight": "Each design decision in the product is backed by a measured experiment here.",
    "stack": [
     "Python",
     "Ollama (qwen3:8b, bge-m3)",
     "ChromaDB",
     "FastAPI",
     ".NET 8",
     "RTX 5060 Ti 8 GB",
     "pytest (727 tests)"
    ]
   }
  },
  {
   "repo": "blns-api-bridge",
   "title": "BLNS API Bridge",
   "category": "ai",
   "tagline": ".NET 8 / IIS reverse proxy that exposed the localhost-only screening engine through a route allow-list and constant-time key check.",
   "why": "A screening engine that runs a local LLM on personal data should never listen on the network itself, yet other machines still had to call it. The machine already ran IIS, so the smallest safe answer was a thin .NET front door that forwards only named routes to the engine on loopback.",
   "impact": [
    "Kept the Python/LLM engine bound to `127.0.0.1` for its whole life (July to October 2026), with every reachable route listed explicitly in 111 lines of C#.",
    "Carried the engine through 16 redeploys between 28 Sep and 5 Oct as the gate pipelines and the six-model bake-off were added, with a backup of the deployed build before each one.",
    "Its limits (manual route edits, an optional key) shaped the product's replacement: Caddy behind Cloudflare with mandatory per-client API keys in ClearScreen."
   ],
   "metrics": [
    ".NET 8 · IIS",
    "16 redeploys",
    "26 allow-listed routes"
   ],
   "stack": [
    "C#",
    ".NET 8",
    "ASP.NET Core",
    "IIS"
   ],
   "fork": false,
   "upstream": null,
   "external": false,
   "dates": {
    "start": "2026-07",
    "end": "2026-10"
   },
   "tests": null,
   "commits": 14,
   "related": [
    "clearscreen",
    "blns-sanctions-screening-rag",
    "local-llm-setup"
   ],
   "cards": {
    "hub": {
     "highlight": "Kept the Python/LLM engine off the network during the R&D; later replaced by Caddy + Cloudflare in ClearScreen.",
     "stack": [
      "C#",
      "ASP.NET Core",
      "IIS"
     ]
    }
   }
  },
  {
   "repo": "onboarding-forms-mas",
   "title": "FormsHub MAS (pseudonym)",
   "category": "ai",
   "tagline": "Multi-agent support assistant: docs-first answers, then a bounded read-only ticket search with layered PII redaction before any model sees the text.",
   "why": "Support answers for the product were split between the documentation site and years of old tickets in the support portal, and finding them by hand was slow. Old tickets also contain customer names and contact details that must never be pasted into an AI chat. I wanted one question box that checks the docs first, then the ticket history, and only shows ticket evidence after the personal data has been removed.",
   "impact": [
    "Replaced two manual searches with one automatic pipeline: docs first, then a bounded read-only ticket search capped at 30 tickets, 6 queries and 12 images",
    "Final release passes 212 automated checks: 77 workflow, 16 KB contract, 98 privacy, 16 ReadMe and 5 browser readiness",
    "One recorded live run reviewed 30 tickets, 178 text items and 12 images in about 520 seconds, without any write access to the portal"
   ],
   "metrics": [
    "9 releases in 8 days",
    "212 checks",
    "4 live agent roles"
   ],
   "stack": [
    "C#/.NET 10",
    "ASP.NET Core",
    "MCP",
    "Playwright",
    "Codex CLI",
    "ReadMe API"
   ],
   "fork": false,
   "upstream": null,
   "external": false,
   "dates": {
    "start": "2026-10",
    "end": "2026-10"
   },
   "tests": 212,
   "commits": 17,
   "related": [
    "enterprise-knowledge-platform",
    "knowledge-base-assistant",
    "confluence-to-guide-converter"
   ],
   "cards": {
    "hub": {
     "highlight": "Answers support questions from product docs and past tickets without exposing customer data to the model.",
     "stack": [
      "C#/.NET 10",
      "MCP",
      "Playwright",
      "Codex CLI"
     ]
    }
   }
  },
  {
   "repo": "video-transcriber",
   "title": "Video Transcriber",
   "category": "ai",
   "tagline": "Local Whisper large-v3 + pyannote subtitle app that detects and re-decodes hallucinated spans and labels speakers.",
   "why": "Training and walkthrough recordings needed accurate subtitles, but cloud transcription sends recordings off the machine and still makes mistakes. Plain local Whisper was close, but now and then it hallucinated looping or invented lines. I wanted a tool that keeps everything local and catches those spans by itself.",
   "impact": [
    "Word accuracy against the Teams transcript of a 13-minute walkthrough went from **92.5 to 95.5** after the repair step, and WER from 7.5% to 4.5%.",
    "Repairing the hallucinated span cut extra (inserted) words from **79 to 19**.",
    "Runs fully on a local 8 GB GPU (Whisper and pyannote take turns on the card). Only `<video>.srt` is ever written next to a video, and **12** unit tests cover the repair and speaker logic."
   ],
   "metrics": [
    "95.5 word accuracy vs Teams",
    "WER 7.5% → 4.5%"
   ],
   "stack": [
    "Python",
    "faster-whisper",
    "pyannote",
    "PyTorch CUDA",
    "Tkinter"
   ],
   "fork": false,
   "upstream": null,
   "external": false,
   "dates": {
    "start": "2026-10",
    "end": "2026-10"
   },
   "tests": 12,
   "commits": 8,
   "related": [
    "youtube-video-downloader",
    "readai-meeting-downloader",
    "enterprise-knowledge-platform"
   ],
   "cards": {
    "hub": {
     "highlight": "Word accuracy against the Teams transcript rose from 92.5 to 95.5 after the repair step, fully on-device.",
     "stack": [
      "Python",
      "faster-whisper",
      "pyannote",
      "CUDA"
     ]
    }
   }
  },
  {
   "repo": "local-llm-setup",
   "title": "Local LLM Setup",
   "category": "ai",
   "tagline": "Two isolated local LLM workloads on one 8 GB GPU, behind an authenticated per-user LAN gateway.",
   "why": "A team wanted a local reasoning model for its knowledge-base chatbot on a shared AI PC that already hosted a confidential KYC-analyst model. Two 7B models don't fit in 8 GB of VRAM together, and raw Ollama has no authentication.",
   "impact": [
    "Repeatable PowerShell automation replaces a hand-built setup: one model server, two named models, one active at a time.",
    "Colleagues reach the model only through a Caddy gateway with per-user bcrypt credentials that can be revoked individually.",
    "Hard separation of prompts, data, logs and routes between the two workloads, written into AGENTS.md so AI coding agents follow it too."
   ],
   "metrics": [
    "2 models on 8 GB",
    "per-user auth",
    "10 scripts verified"
   ],
   "stack": [
    "Ollama",
    "PowerShell",
    "Caddy",
    "Windows"
   ],
   "fork": false,
   "upstream": null,
   "external": false,
   "dates": {
    "start": "2026-07",
    "end": "2026-07"
   },
   "tests": null,
   "commits": 9,
   "related": [
    "knowledge-base-assistant",
    "blns-sanctions-screening-rag",
    "enhancement-spec-generator"
   ]
  },
  {
   "repo": "enhancement-spec-generator",
   "title": "Enhancement Spec Generator",
   "category": "ai",
   "tagline": "A /spec Claude Code plugin: brain dump in, validated enhancement-specification .docx out.",
   "why": "Every client enhancement request needed a written spec before it could be estimated. Writing them by hand meant copying fields into a Word template and chasing blanks, and the quality varied from author to author.",
   "impact": [
    "A strict five-phase interview refuses to move on while any section is blank or vague, so every spec comes out complete.",
    "Claude handles the conversation and prose while tested Python fills the organisation's Word template deterministically, so the file format is never left to the LLM.",
    "Designed, built, calibrated against real tickets and released as v1.0.0 in about two working days."
   ],
   "metrics": [
    "37 tests",
    "v1.0.0 in ~2 days"
   ],
   "stack": [
    "Claude Code Skills",
    "Python",
    "python-docx",
    "pytest"
   ],
   "fork": false,
   "upstream": null,
   "external": false,
   "dates": {
    "start": "2026-05",
    "end": "2026-05"
   },
   "tests": 37,
   "commits": 16,
   "related": [
    "knowledge-base-assistant",
    "blns-sanctions-screening-rag",
    "local-llm-setup"
   ]
  },
  {
   "repo": "claude-sessions-tracker",
   "title": "Claude Sessions Tracker",
   "category": "ai",
   "tagline": "Desktop dashboard for local Claude Code sessions: tokens, models, subagents and one-click session management.",
   "why": "Running several Claude Code sessions and their subagents at once made it hard to see what was still running, which model each used and where the tokens were going. The CLI has no overview.",
   "impact": [
    "One screen shows every session with live token usage summed from the transcripts, never estimated.",
    "Kill, rename and delete sessions without hunting through terminals and folders.",
    "Fully local: no network access and no API key."
   ],
   "metrics": [
    "32 commits in ~5 hours",
    "30 tests"
   ],
   "stack": [
    "Python",
    "CustomTkinter",
    "Matplotlib",
    "watchdog",
    "SQLite"
   ],
   "fork": false,
   "upstream": null,
   "external": false,
   "dates": {
    "start": "2026-05",
    "end": "2026-05"
   },
   "tests": 30,
   "commits": 34,
   "related": [
    "knowledge-base-assistant",
    "blns-sanctions-screening-rag",
    "local-llm-setup"
   ],
   "hubFeature": {
    "subtitle": "every Claude Code session on one screen",
    "body": "A local desktop dashboard that reads Claude Code's own session files under `~/.claude/` and shows every session and subagent in a tabbed UI: **live token usage summed from the JSONL transcripts (never estimated)**, the model each one runs on, and daily charts with a per-session breakdown. Sessions can be **killed, renamed or deleted in one click**. It needs **no network access and no API key**, and was built in about five hours across 32 commits.",
    "highlight": "One screen shows what is still running, on which model, and where the tokens are going.",
    "stack": [
     "Python",
     "CustomTkinter",
     "Matplotlib",
     "watchdog",
     "SQLite",
     "pytest (30 tests)"
    ]
   }
  },
  {
   "repo": "claude-session-tracker",
   "title": "Claude Session Manager (web)",
   "category": "ai",
   "tagline": "Terminal-themed Next.js dashboard to browse, control and audit Claude Code session history.",
   "why": "Claude Code keeps every session as a raw JSONL file. With dozens of repos and hundreds of sessions there was no way to search them, see which were still running, or clean up stale files safely.",
   "impact": [
    "Searchable, keyboard-driven session list with full conversation replay and per-model token stats.",
    "Destructive actions are safe by design: a typed confirmation gate for kills, soft delete to a recoverable trash, and an append-only audit log.",
    "A read-only mode disables every mutation at the server-action level."
   ],
   "metrics": [
    "audit log",
    "read-only mode",
    "Vitest suite"
   ],
   "stack": [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Vitest"
   ],
   "fork": false,
   "upstream": null,
   "external": true,
   "dates": {
    "start": "2026-06",
    "end": "2026-06"
   },
   "tests": null,
   "commits": 7
  },
  {
   "repo": "codex-session-manager",
   "title": "Codex Session Manager",
   "category": "ai",
   "tagline": "Zero-dependency Tkinter monitor for local Codex sessions: processes, tokens, context-window use and rate limits.",
   "why": "With several Codex CLI sessions open it was hard to tell which terminals were alive, which process belonged to which session, and how much of the token budget was left.",
   "impact": [
    "One screen shows every live session, its token usage and the rate-limit windows, with start, stop and kill controls.",
    "Reads only session rollout files and never touches credential stores.",
    "Built in one afternoon from a two-prompt brief."
   ],
   "metrics": [
    "0 dependencies",
    "22 rollouts parsed in live test"
   ],
   "stack": [
    "Python",
    "Tkinter"
   ],
   "fork": false,
   "upstream": null,
   "external": false,
   "dates": {
    "start": "2026-05",
    "end": "2026-05"
   },
   "tests": null,
   "commits": 4,
   "related": [
    "knowledge-base-assistant",
    "blns-sanctions-screening-rag",
    "local-llm-setup"
   ]
  },
  {
   "repo": "codex-skills",
   "title": "Codex Skills",
   "category": "ai",
   "tagline": "Five Claude-style agent skills rewritten for OpenAI Codex: feature dev, PR review, browser testing, data engineering and a setup orchestrator.",
   "why": "Claude Code had a mature workflow setup and Codex had none. The goal was for Codex to work the same way using only official OpenAI-curated plugins, with no copied third-party code.",
   "impact": [
    "Gives Codex the same brainstorm → plan → verify workflow shape, so switching between the two agents doesn't change how work gets done.",
    "Workflow-compatible rewrites that delegate capability to official plugins instead of porting code.",
    "5 of 5 skills pass the official validator."
   ],
   "metrics": [
    "5/5 skills validated",
    "~25 minutes to build"
   ],
   "stack": [
    "Agent Skills",
    "Markdown",
    "Codex"
   ],
   "fork": false,
   "upstream": null,
   "external": false,
   "dates": {
    "start": "2026-06",
    "end": "2026-06"
   },
   "tests": null,
   "commits": 7,
   "related": [
    "knowledge-base-assistant",
    "blns-sanctions-screening-rag",
    "local-llm-setup"
   ]
  },
  {
   "repo": "claude-config-transfer",
   "title": "Claude Config Transfer",
   "category": "ai",
   "tagline": "Export and import a whole Claude Code setup (settings, skills, plugins) to another Windows machine without copying secrets.",
   "why": "Rebuilding a tuned Claude Code environment by hand takes a while and is easy to get wrong, and copying the folder wholesale would carry OAuth tokens and broken absolute paths.",
   "impact": [
    "Two scripts move a full setup: 14 plugins, about 2,300 files.",
    "Credentials and account state are deliberately excluded, and old home-folder paths are rewritten everywhere.",
    "Backs up anything it replaces on the target machine."
   ],
   "metrics": [
    "~2,300 files moved",
    "0 secrets copied"
   ],
   "stack": [
    "PowerShell"
   ],
   "fork": false,
   "upstream": null,
   "external": false,
   "dates": {
    "start": "2026-07",
    "end": "2026-07"
   },
   "tests": null,
   "commits": 5,
   "related": [
    "knowledge-base-assistant",
    "blns-sanctions-screening-rag",
    "local-llm-setup"
   ]
  },
  {
   "repo": "claude-account-switcher",
   "title": "Claude Account Switcher",
   "category": "ai",
   "tagline": "Fork of usage-monitor-for-claude that adds DPAPI-encrypted one-click switching between Claude accounts, with rollback.",
   "why": "Two people shared one Windows login, each with their own Claude subscription. Whoever sat down drained the other's limits, and switching meant logging out and back in every time.",
   "impact": [
    "Save each account once, then switch from the tray with one click, offline, without touching projects, history or instructions.",
    "Credentials are encrypted with Windows DPAPI, and every switch is guarded with backup and rollback.",
    "Built in one session with spec → plan → TDD; 66 new tests on top of the upstream suite."
   ],
   "metrics": [
    "1 click to switch",
    "66 new tests",
    "1,085 tests total"
   ],
   "stack": [
    "Python",
    "DPAPI",
    "pystray",
    "pytest"
   ],
   "fork": true,
   "upstream": "jens-duttke/usage-monitor-for-claude",
   "external": false,
   "dates": {
    "start": "2026-07",
    "end": "2026-07"
   },
   "tests": 66,
   "commits": 23,
   "related": [
    "knowledge-base-assistant",
    "blns-sanctions-screening-rag",
    "local-llm-setup"
   ]
  },
  {
   "repo": "codex-usage-tray",
   "title": "Codex Usage Tray",
   "category": "ai",
   "tagline": "Port of usage-monitor-for-claude to Codex: a tray monitor for the 5-hour and weekly limits via the Codex app-server.",
   "why": "The Claude tray monitor made limits glanceable, but Codex had no equivalent and no public usage endpoint.",
   "impact": [
    "A glanceable tray icon for Codex limits, fed by the CLI's local JSON-RPC server instead of stale logs or brittle scraping.",
    "Handles the real-world failures that sank the first build: blocked PowerShell shims, logged-out CLIs and antivirus quarantines.",
    "43 new tests cover the RPC client, CLI checks, popup and build targets."
   ],
   "metrics": [
    "43 new tests",
    "791 tests total"
   ],
   "stack": [
    "Python",
    "JSON-RPC",
    "pystray",
    "cx_Freeze"
   ],
   "fork": true,
   "upstream": "jens-duttke/usage-monitor-for-claude",
   "external": false,
   "dates": {
    "start": "2026-06",
    "end": "2026-06"
   },
   "tests": 43,
   "commits": 16,
   "related": [
    "knowledge-base-assistant",
    "blns-sanctions-screening-rag",
    "local-llm-setup"
   ]
  },
  {
   "repo": "observatory",
   "title": "Observatory (fork)",
   "category": "ai",
   "tagline": "Real-time AI-agent dashboard, extended with ghost session tracking, a sessions panel and startup process scanning.",
   "why": "The upstream dashboard only tracked sessions started after it launched, and a session vanished the moment it ended, so the view drifted away from what was actually running.",
   "impact": [
    "Ghost tracking keeps a finished session's character on screen and re-adopts it by working directory, so presence survives reconnects.",
    "A startup scan registers agents that were already running, so the dashboard reflects reality from the first second.",
    "A sessions panel with one-click kill, plus three new test suites (+4,139 lines in 27 commits)."
   ],
   "metrics": [
    "+4,139 lines",
    "3 new test suites"
   ],
   "stack": [
    "Bun",
    "TypeScript",
    "xterm.js",
    "CodeMirror"
   ],
   "fork": true,
   "upstream": "sreyas-endor/observatory",
   "external": true,
   "dates": {
    "start": "2026-06",
    "end": "2026-06"
   },
   "tests": null,
   "commits": 28
  },
  {
   "repo": "report-downloader",
   "title": "Report Downloader",
   "category": "automation",
   "tagline": "One-click month-end PDF/Excel dashboard exports for about 30 clients, plus an auto-built billing CSV.",
   "why": "Every month someone clicked through a reporting portal for about 30 clients: set filters, execute, export, rename and file each report, then copy billable totals into a billing sheet by hand. That meant hours of clicking with plenty of room for error.",
   "impact": [
    "The whole month-end run happens unattended: pick clients, reports and month, press Start.",
    "The billing CSV is built straight from the Excel downloads, so no totals are retyped.",
    "One failing client never stops the others, and a single end-of-run summary lists anything that needs a human.",
    "Exe shrank from 1.53 GB to 291 MB through deferred imports and targeted browser bundling."
   ],
   "metrics": [
    "~30 clients per run",
    "266 tests",
    "1.53 GB → 291 MB exe"
   ],
   "stack": [
    "Python",
    "Playwright",
    "Tkinter",
    "openpyxl",
    "PyInstaller"
   ],
   "fork": false,
   "upstream": null,
   "external": false,
   "dates": {
    "start": "2026-05",
    "end": "2026-09"
   },
   "tests": 266,
   "commits": 107,
   "related": [
    "incident-report-scraper",
    "portal-account-deactivator",
    "mailing-list-builder"
   ]
  },
  {
   "repo": "incident-report-scraper",
   "title": "Incident Report Scraper",
   "category": "automation",
   "tagline": "Scrapes a support portal's incidents into a change-tracked Excel workbook and an offline HTML dashboard with sentiment.",
   "why": "The portal listed quality incidents but couldn't answer what a team lead actually asks: which categories keep coming back, who is marked at fault, and how big and old the open backlog is.",
   "impact": [
    "One click turns about 340 incidents into trends, leaderboards, backlog age and sentiment.",
    "An incremental store detects genuine field changes between runs, giving the team a living record instead of snapshots.",
    "All analysis runs fully offline, so no incident text leaves the machine, and a self-contained HTML report can be emailed as-is."
   ],
   "metrics": [
    "~340 incidents",
    "204 tests",
    "12 days to v1.1"
   ],
   "stack": [
    "Python",
    "Playwright",
    "PySide6",
    "openpyxl",
    "VADER"
   ],
   "fork": false,
   "upstream": null,
   "external": false,
   "dates": {
    "start": "2026-07",
    "end": "2026-07"
   },
   "tests": 204,
   "commits": 59,
   "related": [
    "report-downloader",
    "portal-account-deactivator",
    "mailing-list-builder"
   ]
  },
  {
   "repo": "portal-account-deactivator",
   "title": "Portal Account De-Activator",
   "category": "automation",
   "tagline": "Safe batch offboarding of portal accounts: read-only preview, confirm gate, per-account verification and a full audit trail.",
   "why": "Offboarding meant opening each leaver's edit form and unticking Active, one by one. The substring filter and a Delete button right next to Edit made a mistake easy and expensive.",
   "impact": [
    "A whole batch of accounts is deactivated in one run instead of one form at a time.",
    "Nothing is written before an explicit Confirm, and every change is re-read before it counts as done, with an unverified save treated as a failure.",
    "Every run leaves an audit CSV and log for compliance."
   ],
   "metrics": [
    "138 offline tests",
    "6 live tests",
    "3 days spec → exe"
   ],
   "stack": [
    "Python",
    "PySide6",
    "Playwright",
    "keyring"
   ],
   "fork": false,
   "upstream": null,
   "external": false,
   "dates": {
    "start": "2026-09",
    "end": "2026-09"
   },
   "tests": 138,
   "commits": 31,
   "related": [
    "report-downloader",
    "incident-report-scraper",
    "mailing-list-builder"
   ]
  },
  {
   "repo": "mailing-list-builder",
   "title": "Mailing List Builder",
   "category": "automation",
   "tagline": "Mailing lists built from the portal roster as saved rules plus exceptions, with one-click Outlook export.",
   "why": "Internal mailing lists were kept by hand and drifted every time someone joined or left.",
   "impact": [
    "Lists are rules plus deliberate exceptions, so a new hire is picked up automatically on the next run.",
    "The first department crawl took 145 seconds instead of the estimated 8 to 10 minutes.",
    "Guards against silent mistakes: addresses without an @ are blanked, and filters can't quietly narrow who gets mailed."
   ],
   "metrics": [
    "145 tests",
    "76-person roster",
    "145 s crawl"
   ],
   "stack": [
    "Python",
    "PySide6",
    "Playwright",
    "keyring"
   ],
   "fork": false,
   "upstream": null,
   "external": false,
   "dates": {
    "start": "2026-09",
    "end": "2026-09"
   },
   "tests": 145,
   "commits": 10,
   "related": [
    "report-downloader",
    "incident-report-scraper",
    "portal-account-deactivator"
   ]
  },
  {
   "repo": "ticket-watchlist-updater",
   "title": "Ticket Watchlist Updater",
   "category": "automation",
   "tagline": "One-click sync of a live ticket export into a multi-sheet Excel watchlist.",
   "why": "Every morning someone exported the open-tickets query and copied status, priority, assignee and dates into each sheet of a shared watchlist by hand.",
   "impact": [
    "The daily copy-paste became one click: export, back up, update every mapped column by ticket ID, and flag tickets that dropped off.",
    "117 real runs recorded in daily use between February and May 2026.",
    "Credentials and paths moved out of the source and into user settings."
   ],
   "metrics": [
    "117 real runs",
    "5+ sheets synced"
   ],
   "stack": [
    "Python",
    "Playwright",
    "openpyxl",
    "Tkinter"
   ],
   "fork": false,
   "upstream": null,
   "external": false,
   "dates": {
    "start": "2026-01",
    "end": "2026-05"
   },
   "tests": null,
   "commits": 7,
   "related": [
    "report-downloader",
    "incident-report-scraper",
    "portal-account-deactivator"
   ]
  },
  {
   "repo": "enhancement-checks-automation",
   "title": "Enhancement Checks Automation",
   "category": "automation",
   "tagline": "Five-phase Selenium clean-up of 147 enhancement tickets, with dry runs and Excel audit trails.",
   "why": "Before a release every enhancement ticket needed a standard set of review tasks, assigned and closed. An audit found missing tasks, blank assignees and open tasks across 147 tickets, and fixing each by hand meant several forms per ticket.",
   "impact": [
    "Audited and repaired 147 tickets in three working sessions instead of weeks of manual edits.",
    "Every editing phase has a dry-run mode and writes an Excel audit, which made a risky bulk edit reviewable.",
    "Learned the correct assignee for each task from correctly set-up tickets instead of relying on a hand-kept mapping."
   ],
   "metrics": [
    "147 tickets",
    "5 phases",
    "3 sessions"
   ],
   "stack": [
    "Python",
    "Selenium",
    "pandas",
    "Tkinter"
   ],
   "fork": false,
   "upstream": null,
   "external": false,
   "dates": {
    "start": "2026-05",
    "end": "2026-05"
   },
   "tests": null,
   "commits": 8,
   "related": [
    "report-downloader",
    "incident-report-scraper",
    "portal-account-deactivator"
   ]
  },
  {
   "repo": "ticket-auto-updater",
   "title": "Ticket Auto Updater",
   "category": "automation",
   "tagline": "Chrome extension that fills the same four ticket fields and can press Update for you.",
   "why": "Updating a batch of tickets meant setting the same four dropdowns to the same values by hand, dozens of times.",
   "impact": [
    "Repetitive field updates became a two-click action per ticket.",
    "Fields are found by their visible label instead of generated IDs, so it survives portal changes and works on other forms."
   ],
   "metrics": [
    "4 fields per click",
    "0 portal IDs needed"
   ],
   "stack": [
    "Chrome MV3",
    "JavaScript"
   ],
   "fork": false,
   "upstream": null,
   "external": false,
   "dates": {
    "start": "2026-04",
    "end": "2026-04"
   },
   "tests": null,
   "commits": 5,
   "related": [
    "report-downloader",
    "incident-report-scraper",
    "portal-account-deactivator"
   ]
  },
  {
   "repo": "readai-meeting-downloader",
   "title": "Read AI Meeting Downloader",
   "category": "automation",
   "tagline": "Bulk exporter for Read AI meetings (recordings, reports, transcripts) into per-client folders, with self-implemented OAuth 2.1 + PKCE.",
   "why": "The meeting-notes service had no practical bulk export, so archiving client meetings meant opening and downloading each one by hand. The recordings it served also couldn't be seeked in desktop players. I wanted a one-pass archive, sorted by client, that never stores credentials in plain text.",
   "impact": [
    "Bulk export in one pass: each meeting becomes a recording, a Markdown report and a transcript, filed in a per-client folder with a CSV index",
    "Recordings made seekable with a lossless ffmpeg remux, at about 1 second per hour of video, with no re-encoding",
    "No third-party dependencies, credentials encrypted with Windows DPAPI, and 14 offline unit tests passing"
   ],
   "metrics": [
    "0 dependencies",
    "14 tests",
    "OAuth 2.1 + PKCE"
   ],
   "stack": [
    "Python",
    "Tkinter",
    "DPAPI",
    "ffmpeg"
   ],
   "fork": false,
   "upstream": null,
   "external": false,
   "dates": {
    "start": "2026-10",
    "end": "2026-10"
   },
   "tests": 14,
   "commits": 5,
   "related": [
    "video-transcriber",
    "youtube-video-downloader",
    "enterprise-knowledge-platform"
   ],
   "cards": {
    "hub": {
     "tagline": "Bulk exporter for Read AI meetings (recordings, reports, transcripts) into per-client folders.",
     "highlight": "A whole meeting archive exported and sorted in one run, with self-implemented OAuth 2.1 + PKCE and DPAPI-encrypted credentials."
    }
   }
  },
  {
   "repo": "youtube-video-downloader",
   "title": "YouTube Video Downloader",
   "category": "automation",
   "tagline": "One-window playlist and video downloader over yt-dlp, with quality presets and pause/resume.",
   "why": "A knowledge-base proof of concept needed a local corpus of public product and training videos. Downloading playlists one video at a time from the command line was slow and unfriendly. So I built a one-window app: paste a playlist link and walk away.",
   "impact": [
    "Collected the video corpus for the knowledge-base POC, ready for local transcription with [video-transcriber](https://github.com/Ark310/video-transcriber).",
    "Flat extraction turns a whole playlist into one queue row per video in seconds, and those videos then download one by one with pause, resume and stop.",
    "**5** quality presets (up to best available, or MP3) and cookies from **4** browsers, in a single Python file. ffmpeg needs no setup."
   ],
   "metrics": [
    "single file",
    "playlist → queue"
   ],
   "stack": [
    "Python",
    "yt-dlp",
    "ffmpeg",
    "Tkinter"
   ],
   "fork": false,
   "upstream": null,
   "external": false,
   "dates": {
    "start": "2026-10",
    "end": "2026-10"
   },
   "tests": 2,
   "commits": 3,
   "related": [
    "video-transcriber",
    "readai-meeting-downloader",
    "enterprise-knowledge-platform"
   ],
   "cards": {
    "hub": {
     "highlight": "Built the training-video corpus for the knowledge POCs."
    }
   }
  },
  {
   "repo": "tickets-due-response-monitor",
   "title": "Tickets Due Response Monitor",
   "category": "automation",
   "tagline": "Daily queue monitor that posts threshold alerts to the team through Power Automate Desktop.",
   "why": "Tickets waiting on a reply piled up on busy days, and nobody noticed until the queue was large.",
   "impact": [
    "The team gets a message sized to the problem every weekday morning: nothing when the queue is short, and a clear call to action when it is too long.",
    "79 logged runs turned an alert into a time series of queue health (6 to 63 tickets, mean about 35).",
    "Output-only design (no webhook in the code) made it safe to share and easy to reuse."
   ],
   "metrics": [
    "79 logged runs",
    "daily 9 a.m. check"
   ],
   "stack": [
    "Python",
    "Playwright",
    "pandas",
    "Power Automate Desktop"
   ],
   "fork": false,
   "upstream": null,
   "external": false,
   "dates": {
    "start": "2026-01",
    "end": "2026-06"
   },
   "tests": null,
   "commits": 5,
   "related": [
    "report-downloader",
    "incident-report-scraper",
    "portal-account-deactivator"
   ]
  },
  {
   "repo": "reporting-tools-suite",
   "title": "Reporting Tools Suite",
   "category": "reporting",
   "tagline": "Four reporting tools in one desktop app, with a shared 2FA session broker and a Nuitka + Inno Setup installer.",
   "why": "A support team ran four separate reporting tools against two internal portals, each with its own window, sign-in and credential store. Once the support portal required a 30-second authenticator code, a morning of reporting meant typing codes again and again. I wanted one app with one sign-in per launch, without changing how any report is calculated.",
   "impact": [
    "Four desktop tools merged into one window with a single shared sign-in. The live smoke test showed exactly one 2FA prompt per session across all four apps.",
    "Every metric preserved: each app's original tests run in the merged tree (1,613 passing on day one), and a golden-output harness compares the suite's copies against the originals.",
    "Shipped as a natively compiled Nuitka build with a per-user installer that needs no admin rights. Passwords live only in Windows Credential Manager."
   ],
   "metrics": [
    "4 apps → 1",
    "1 sign-in per launch",
    "62 commits in 15 days"
   ],
   "stack": [
    "Python",
    "PySide6",
    "Playwright",
    "keyring",
    "Nuitka",
    "Inno Setup"
   ],
   "fork": false,
   "upstream": null,
   "external": false,
   "dates": {
    "start": "2026-10",
    "end": "2026-10"
   },
   "tests": 2427,
   "commits": 65,
   "related": [
    "report-downloader",
    "weekly-time-reports",
    "resource-matrix",
    "incident-report-scraper"
   ],
   "cards": {
    "home": {
     "problem": "Four reporting tools meant four windows, four sign-ins and 30-second authenticator codes typed again and again.",
     "stat": "4 apps → 1",
     "statLabel": "one install and one 2FA sign-in per launch"
    },
    "hub": {
     "highlight": "One install and one sign-in per launch instead of four, golden-tested to calculate exactly as the originals did.",
     "stack": [
      "Python",
      "PySide6",
      "Playwright",
      "Nuitka"
     ]
    },
    "profile": {
     "tagline": "Four reporting tools merged into one PySide6 desktop app with a shared 2FA sign-in and a Nuitka + Inno Setup installer.",
     "highlight": "One install and one sign-in instead of four, golden-tested to calculate exactly as the originals did.",
     "stack": [
      "Python",
      "PySide6",
      "Playwright",
      "Nuitka",
      "Inno Setup"
     ]
    }
   },
   "hubFeature": {
    "subtitle": "four tools, one desktop app",
    "body": "Merges the report downloader, weekly time ledger, incident scraper and resource matrix into **one PySide6 app** with a shared 2FA session broker (one sign-in per launch), keyring-backed settings, **golden-output tests** proving each tool calculates exactly as before, layered anti-tamper, and a **Nuitka-compiled build with an Inno Setup installer**.",
    "highlight": "Four separate tools, logins and installs became one app with one sign-in.",
    "stack": [
     "Python",
     "PySide6",
     "Playwright",
     "keyring",
     "Nuitka",
     "Inno Setup",
     "pytest (2,400+ passing)"
    ]
   }
  },
  {
   "repo": "weekly-time-reports",
   "title": "Weekly Time Reports",
   "category": "reporting",
   "tagline": "A portal-driven desktop app that replaced a hand-maintained weekly timesheet workbook.",
   "why": "Every week an analyst pivoted a month of time-ledger rows in Excel, hand-typed leave markers and kept divisors current by hand. An audit of the old workbooks found five arithmetic defects.",
   "impact": [
    "Replaced the manual workbook with a one-click run that outputs Excel, PDF and a scheduled Outlook email.",
    "Matched the legacy workbook 48 of 48 before cut-over, then logged every deviation instead of silently copying the old defects.",
    "Availability-aware hours from real leave and holiday records; the deviation log was cut from 111 to 30 on real data.",
    "11 tagged releases in 31 days."
   ],
   "metrics": [
    "48/48 legacy match",
    "811 tests",
    "11 releases"
   ],
   "stack": [
    "Python",
    "PySide6",
    "Playwright",
    "openpyxl",
    "Outlook"
   ],
   "fork": false,
   "upstream": null,
   "external": false,
   "dates": {
    "start": "2026-07",
    "end": "2026-09"
   },
   "tests": 811,
   "commits": 147,
   "related": [
    "resource-matrix",
    "support-portal-dashboard-widgets",
    "weekly-ticket-status-reporter"
   ],
   "hubFeature": {
    "subtitle": "a weekly timesheet workbook, rebuilt as an app",
    "body": "A PySide6 desktop app that replaced a hand-maintained weekly timesheet workbook. A Playwright session pulls the time ledger, leave and holidays from the support portal, computes **availability-aware hours**, and produces **Excel, PDF and a scheduled Outlook email** in one click. An audit of the old workbooks found five arithmetic defects; before cut-over the app **matched the legacy workbook 48 of 48**, and every deviation is logged instead of silently copied. 11 tagged releases in 31 days.",
    "highlight": "A report built by hand every week became a one-click run, with the old workbook's defects found and logged instead of copied.",
    "stack": [
     "Python",
     "PySide6",
     "Playwright",
     "openpyxl",
     "Outlook",
     "pytest (811 tests)"
    ]
   }
  },
  {
   "repo": "resource-matrix",
   "title": "Resource Matrix",
   "category": "reporting",
   "tagline": "Monthly capacity, utilisation and sprint-load matrix per department and person, reconciled to the hour.",
   "why": "An engineering manager wanted one screen for capacity, logged hours, sprint plans and unplanned work, but the portal's exports disagreed with each other and with its own screens.",
   "impact": [
    "One screen and a one-click PDF answer capacity questions for any month.",
    "Found that the portal's own report charged a flat three holidays where a location had two, double-counted holidays inside leave, and repeated lifetime hours on every sprint row.",
    "Reconciled 448 person-months and fixed leave paging that had stopped at 100 of 1,028 records."
   ],
   "metrics": [
    "510 tests",
    "448 person-months reconciled"
   ],
   "stack": [
    "Python",
    "PySide6",
    "Playwright",
    "T-SQL"
   ],
   "fork": false,
   "upstream": null,
   "external": false,
   "dates": {
    "start": "2026-08",
    "end": "2026-09"
   },
   "tests": 510,
   "commits": 20,
   "related": [
    "weekly-time-reports",
    "support-portal-dashboard-widgets",
    "weekly-ticket-status-reporter"
   ]
  },
  {
   "repo": "support-portal-dashboard-widgets",
   "title": "Support Portal Dashboard Widgets",
   "category": "reporting",
   "tagline": "SQL dashboard widgets (misclassification checks, SLA, open tickets) and the bugs behind the numbers.",
   "why": "Dashboard numbers didn't add up: a client's widget disagreed with their export, tickets went missing from queues, and some sat under combinations the workflow doesn't allow.",
   "impact": [
    "Each widget ships with the SQL, the bug that was found and how it was fixed.",
    "The misclassified-tickets rulebook was proved against all 84 workflow branches and 1,987 rows before the SQL was written.",
    "Root-caused a ticket missing from a response queue with read-only evidence gathering."
   ],
   "metrics": [
    "84 branches verified",
    "1,987 rows"
   ],
   "stack": [
    "T-SQL",
    "SQL Server"
   ],
   "fork": false,
   "upstream": null,
   "external": false,
   "dates": {
    "start": "2026-04",
    "end": "2026-09"
   },
   "tests": null,
   "commits": 13,
   "related": [
    "weekly-time-reports",
    "resource-matrix",
    "weekly-ticket-status-reporter"
   ]
  },
  {
   "repo": "weekly-ticket-status-reporter",
   "title": "Weekly Ticket Status Reporter",
   "category": "reporting",
   "tagline": "Weekly backlog status workbook with week-over-week trends, built from two ticket exports.",
   "why": "Each week the support lead rebuilt a pivot table by hand to report delayed, on-time and undated tickets.",
   "impact": [
    "The weekly pivot became one click, with week-over-week change already calculated.",
    "Fixed a bucket bug inherited from the manual pivot: tickets 121–150 days late had been reported in the wrong bucket."
   ],
   "metrics": [
    "4-sheet workbook",
    "1 click"
   ],
   "stack": [
    "Python",
    "pandas",
    "openpyxl",
    "Tkinter"
   ],
   "fork": false,
   "upstream": null,
   "external": false,
   "dates": {
    "start": "2026-01",
    "end": "2026-01"
   },
   "tests": null,
   "commits": 6,
   "related": [
    "weekly-time-reports",
    "resource-matrix",
    "support-portal-dashboard-widgets"
   ]
  },
  {
   "repo": "average-days-in-status",
   "title": "Average Days in Status",
   "category": "reporting",
   "tagline": "Time-in-status analytics in T-SQL, plus a batch ticket-to-PDF exporter.",
   "why": "The team needed to know how long tickets sat in post-release testing, but the portal had no time-in-status report.",
   "impact": [
    "Pulls enter and exit dates straight from the ticket history, ready to average in Excel.",
    "Batch-saves ticket print views with full history as PDFs for offline review.",
    "Reused the login flow from the watchlist project instead of rewriting it."
   ],
   "metrics": [
    "SQL + PDF tool"
   ],
   "stack": [
    "T-SQL",
    "Python",
    "Playwright"
   ],
   "fork": false,
   "upstream": null,
   "external": false,
   "dates": {
    "start": "2026-03",
    "end": "2026-03"
   },
   "tests": null,
   "commits": 6,
   "related": [
    "weekly-time-reports",
    "resource-matrix",
    "support-portal-dashboard-widgets"
   ]
  },
  {
   "repo": "office-automation-scripts",
   "title": "Office Automation Scripts",
   "category": "reporting",
   "tagline": "A weekly ticket-aging workbook and a daily due-response Teams reminder flow.",
   "why": "Every week someone bucketed late tickets in Excel by hand, and every morning someone checked how many clients were waiting on a reply.",
   "impact": [
    "The weekly aging summary is generated from two exports and last week's numbers.",
    "The daily check became a Power Automate reminder built on the due-response monitor."
   ],
   "metrics": [
    "weekly + daily chores automated"
   ],
   "stack": [
    "Python",
    "pandas",
    "Tkinter",
    "Power Automate"
   ],
   "fork": false,
   "upstream": null,
   "external": false,
   "dates": {
    "start": "2026-01",
    "end": "2026-01"
   },
   "tests": null,
   "commits": 3,
   "related": [
    "weekly-time-reports",
    "resource-matrix",
    "support-portal-dashboard-widgets"
   ]
  },
  {
   "repo": "confluence-to-guide-converter",
   "title": "Confluence to Guide Converter",
   "category": "docs",
   "tagline": "Offline pipeline that turns a flat Confluence knowledge base into a structured ReadMe guide site.",
   "why": "About 685 help articles across 27 spaces were moving to ReadMe, but Confluence was flat (a 133-item sidebar) and the earlier scrape had no page identity, so nothing could be updated in place.",
   "impact": [
    "Derives a navigable hierarchy, rewrites every body to ReadMe-ready MDX and assigns stable slugs keyed on page IDs.",
    "The build is only accepted once rdme's dry run passes on all 730 pages.",
    "Live probes caught three spec errors and a design flaw that would have published nothing, before any of it shipped."
   ],
   "metrics": [
    "730 pages",
    "90 tests",
    "built in 1 day"
   ],
   "stack": [
    "Python",
    "YAML",
    "rdme"
   ],
   "fork": false,
   "upstream": null,
   "external": false,
   "dates": {
    "start": "2026-09",
    "end": "2026-09"
   },
   "tests": 90,
   "commits": 22,
   "related": [
    "workflow-spec-docs"
   ]
  },
  {
   "repo": "workflow-spec-docs",
   "title": "Workflow Spec Docs",
   "category": "docs",
   "tagline": "Functional specs for configurable project → category → status workflows, published with GitHub Pages.",
   "why": "Which statuses a ticket could use depended on its project and category, but those rules lived in people's heads and a hand-kept document. That caused misfiled tickets, and any change needed a developer.",
   "impact": [
    "A single reference document became the source of truth for every allowed workflow branch.",
    "An admin spec makes the rules editable in the portal, with draft → impact → publish and rollback.",
    "Reverse-engineering showed that 15 category profiles were really 4."
   ],
   "metrics": [
    "84 branches",
    "15 → 4 profiles"
   ],
   "stack": [
    "HTML",
    "CSS"
   ],
   "fork": false,
   "upstream": null,
   "external": false,
   "dates": {
    "start": "2026-06",
    "end": "2026-09"
   },
   "tests": null,
   "commits": 4,
   "related": [
    "confluence-to-guide-converter"
   ]
  },
  {
   "repo": "gcc-server-2019-installer",
   "title": "GCC on Windows Server 2019",
   "category": "systems",
   "tagline": "Reverse-engineered a consumer utility's installer and device database to run it on Windows Server 2019.",
   "why": "A consumer fan/RGB/GPU utility installed on Windows Server 2019 but couldn't talk to the graphics card, and the vendor only supports Windows 10/11.",
   "impact": [
    "Root-caused the failure to one missing PCI subsystem entry in the installer's SQLite device database.",
    "A single PowerShell script now installs it with the right compatibility settings and patches the entry with a backup, and it worked on the target machine.",
    "About 36 minutes from the pasted error log to a working fix."
   ],
   "metrics": [
    "~36 min to fix",
    "0 parser errors"
   ],
   "stack": [
    "PowerShell",
    "Python",
    "SQLite"
   ],
   "fork": false,
   "upstream": null,
   "external": false,
   "dates": {
    "start": "2026-07",
    "end": "2026-07"
   },
   "tests": null,
   "commits": 7
  },
  {
   "repo": "web-app-security-assessment",
   "title": "Web App Security Assessment",
   "category": "security",
   "tagline": "OWASP WSTG-aligned methodology and templates from an authorized staging assessment and its October follow-up.",
   "why": "Support teams often inherit a customer-facing portal with no security baseline, and a one-off pentest doesn't leave a repeatable process behind.",
   "impact": [
    "Turns one assessment into a reusable kit: rules of engagement, checklist, severity model and report template.",
    "Findings are rated consistently with CVSS, adjusted for business context.",
    "The real engagement stays confidential; only the generalized method is public."
   ],
   "metrics": [
    "OWASP WSTG",
    "CVSS-rated"
   ],
   "stack": [
    "OWASP WSTG",
    "CVSS",
    "OWASP ZAP"
   ],
   "fork": false,
   "upstream": null,
   "external": false,
   "dates": {
    "start": "2026-09",
    "end": "2026-10"
   },
   "tests": null,
   "commits": 7
  },
  {
   "repo": "monthly-reports-automation",
   "title": "Monthly Reports Automation",
   "category": "experimental",
   "tagline": "An API-first attempt at report automation, kept as an engineering log of what didn't work.",
   "why": "The first idea for month-end reports was to skip the browser and call the reporting portal's web API directly.",
   "impact": [
    "Proved why the API route failed (HTML returned instead of JSON, cookieless sessions), which led straight to the browser-automation design that shipped as Report Downloader.",
    "Lessons carried forward: check that an API returns data early, and test against a known-good public instance."
   ],
   "metrics": [
    "25 tests",
    "5 attempts"
   ],
   "stack": [
    "Python",
    "requests",
    "Tkinter"
   ],
   "fork": false,
   "upstream": null,
   "external": false,
   "dates": {
    "start": "2026-02",
    "end": "2026-05"
   },
   "tests": 25,
   "commits": 13
  },
  {
   "repo": "HeartGuard",
   "title": "HeartGuard",
   "category": "web",
   "tagline": "Apple-inspired single-page product site with a password-protected inline edit mode, with no framework and no build step.",
   "why": "Static marketing pages go stale once the developer leaves, and a full CMS is overkill for a single product page on shared hosting.",
   "impact": [
    "Non-technical owners edit every word, image and section in the browser, with no CMS or database.",
    "Deploys to any shared host with zero dependencies.",
    "The admin login uses a bcrypt hash, and config and data are blocked from direct web access."
   ],
   "metrics": [
    "0 dependencies",
    "bcrypt admin"
   ],
   "stack": [
    "PHP",
    "JavaScript",
    "CSS"
   ],
   "fork": false,
   "upstream": null,
   "external": true,
   "dates": {
    "start": "2026-06",
    "end": "2026-06"
   },
   "tests": null,
   "commits": 14
  }
 ],
 "skills": {
  "groups": [
   {
    "id": "support",
    "name": "IT Support & Endpoints",
    "icon": "🛠️",
    "skills": [
     {
      "name": "Tier 1/2 Support",
      "where": [
       "apple-ts",
       "apple-spec",
       "itpc",
       "york-eep"
      ]
     },
     {
      "name": "Help Desk / Service Desk",
      "where": [
       "itpc",
       "york-eep"
      ]
     },
     {
      "name": "Onsite & Remote Troubleshooting",
      "where": [
       "apple-ts",
       "apple-spec",
       "itpc",
       "york-eep",
       "york-uit"
      ]
     },
     {
      "name": "Hardware/Software Diagnostics",
      "where": [
       "apple-ts",
       "apple-spec",
       "itpc",
       "york-eep"
      ]
     },
     {
      "name": "Break-Fix Support",
      "where": [
       "apple-ts",
       "apple-spec",
       "york-uit"
      ]
     },
     {
      "name": "macOS Support & Administration",
      "where": [
       "apple-ts",
       "apple-spec",
       "york-eep"
      ]
     },
     {
      "name": "Windows 11",
      "where": [
       "itpc",
       "york-eep"
      ]
     },
     {
      "name": "iOS / iPadOS",
      "where": [
       "apple-ts",
       "apple-spec"
      ]
     },
     {
      "name": "Device Setup & Provisioning",
      "where": [
       "apple-ts",
       "apple-spec",
       "itpc",
       "york-eep"
      ]
     },
     {
      "name": "Endpoint Lifecycle & Asset Management",
      "where": [
       "itpc",
       "york-eep"
      ]
     },
     {
      "name": "Backup Restore & System Recovery",
      "where": [
       "apple-ts",
       "apple-spec",
       "itpc"
      ]
     },
     {
      "name": "Printers, POS & Peripherals",
      "where": [
       "apple-ts",
       "apple-spec",
       "itpc",
       "york-eep"
      ]
     },
     {
      "name": "A/V Systems",
      "where": [
       "york-eep",
       "york-uit"
      ]
     },
     {
      "name": "Remote Support Tools (TeamViewer, AnyDesk)",
      "where": [
       "itpc"
      ]
     }
    ]
   },
   {
    "id": "network",
    "name": "Networking & Infrastructure",
    "icon": "🌐",
    "skills": [
     {
      "name": "TCP/IP",
      "where": [
       "itpc",
       "york-eep"
      ]
     },
     {
      "name": "DNS / DHCP",
      "where": [
       "itpc"
      ]
     },
     {
      "name": "VPN & Remote Access",
      "where": [
       "apple-ts",
       "apple-spec",
       "york-eep",
       "york-uit"
      ]
     },
     {
      "name": "Wi-Fi & Ethernet",
      "where": [
       "apple-ts",
       "apple-spec",
       "itpc",
       "york-eep",
       "york-uit"
      ]
     },
     {
      "name": "Subnetting & VLANs",
      "where": [
       "itpc"
      ]
     },
     {
      "name": "Wireless Access Points",
      "where": [
       "itpc"
      ]
     },
     {
      "name": "VoIP / Teams Calling",
      "where": [
       "itpc",
       "york-eep"
      ]
     },
     {
      "name": "Bluetooth",
      "where": [
       "apple-ts",
       "apple-spec"
      ]
     },
     {
      "name": "Home Lab",
      "where": []
     },
     {
      "name": "Local LLM Gateways (Caddy)",
      "where": [
       "projects:ai"
      ]
     }
    ]
   },
   {
    "id": "microsoft",
    "name": "Microsoft, Cloud & Platforms",
    "icon": "☁️",
    "skills": [
     {
      "name": "Microsoft 365 (Teams, SharePoint, Outlook, Exchange Online)",
      "where": [
       "itpc",
       "york-eep"
      ]
     },
     {
      "name": "Microsoft Azure",
      "where": []
     },
     {
      "name": "Microsoft Entra ID (Azure AD)",
      "where": [
       "itpc"
      ]
     },
     {
      "name": "Active Directory",
      "where": [
       "itpc"
      ]
     },
     {
      "name": "Google Workspace",
      "where": [
       "itpc",
       "york-eep"
      ]
     },
     {
      "name": "Slack Administration",
      "where": [
       "itpc"
      ]
     },
     {
      "name": "AWS (EC2, S3, VPC, IAM, Lambda)",
      "where": []
     },
     {
      "name": "Hyper-V & VMware",
      "where": []
     },
     {
      "name": "Linux",
      "where": [
       "itpc"
      ]
     },
     {
      "name": "Windows Server",
      "where": [
       "projects:systems"
      ]
     },
     {
      "name": "Dynamics 365 / CRM",
      "where": [
       "itpc",
       "york-eep"
      ]
     },
     {
      "name": "Salesforce",
      "where": [
       "york-uit"
      ]
     },
     {
      "name": "Orbis CRM",
      "where": [
       "york-eep"
      ]
     },
     {
      "name": "SAP (ERP)",
      "where": []
     }
    ]
   },
   {
    "id": "identity",
    "name": "Identity & Access",
    "icon": "🔑",
    "skills": [
     {
      "name": "Provisioning / Deprovisioning",
      "where": [
       "itpc",
       "york-eep"
      ]
     },
     {
      "name": "Role-Based Access Control",
      "where": [
       "itpc",
       "york-eep"
      ]
     },
     {
      "name": "Least Privilege",
      "where": [
       "itpc"
      ]
     },
     {
      "name": "MFA & Authentication",
      "where": [
       "apple-ts",
       "apple-spec",
       "itpc",
       "york-eep"
      ]
     },
     {
      "name": "Okta",
      "where": [
       "itpc"
      ]
     },
     {
      "name": "Account Administration",
      "where": [
       "itpc",
       "york-eep"
      ]
     },
     {
      "name": "Windows DPAPI Credential Storage",
      "where": [
       "projects:ai",
       "projects:automation"
      ]
     }
    ]
   },
   {
    "id": "itsm",
    "name": "ITSM & Service Operations",
    "icon": "🎫",
    "skills": [
     {
      "name": "JIRA / Jira Service Management",
      "where": [
       "itpc",
       "york-eep"
      ]
     },
     {
      "name": "ServiceNow",
      "where": [
       "itpc",
       "york-eep"
      ]
     },
     {
      "name": "SLA Management",
      "where": [
       "itpc"
      ]
     },
     {
      "name": "Incident & Service Request Management",
      "where": [
       "apple-ts",
       "apple-spec",
       "itpc",
       "york-eep"
      ]
     },
     {
      "name": "Ticket Triage & Prioritization",
      "where": [
       "apple-ts",
       "apple-spec",
       "itpc"
      ]
     },
     {
      "name": "Escalation Management",
      "where": [
       "apple-ts",
       "apple-spec",
       "itpc",
       "york-eep"
      ]
     },
     {
      "name": "Root-Cause Analysis",
      "where": [
       "itpc",
       "york-eep",
       "projects:reporting"
      ]
     },
     {
      "name": "Knowledge Management",
      "where": [
       "itpc",
       "york-uit",
       "projects:ai",
       "projects:docs"
      ]
     },
     {
      "name": "UAT",
      "where": [
       "itpc",
       "york-eep",
       "york-uit"
      ]
     },
     {
      "name": "Change Management",
      "where": [
       "itpc",
       "york-eep"
      ]
     },
     {
      "name": "ITIL (in progress)",
      "where": []
     }
    ]
   },
   {
    "id": "security",
    "name": "Security & Compliance",
    "icon": "🔐",
    "skills": [
     {
      "name": "MDM & Configuration Profiles",
      "where": [
       "apple-ts",
       "apple-spec"
      ]
     },
     {
      "name": "Endpoint Security (patching, AV, encryption)",
      "where": [
       "apple-ts",
       "apple-spec",
       "itpc"
      ]
     },
     {
      "name": "Disk Encryption",
      "where": [
       "apple-ts",
       "apple-spec"
      ]
     },
     {
      "name": "AML / Regulatory Support",
      "where": [
       "itpc"
      ]
     },
     {
      "name": "Privacy & Secure Data Handling",
      "where": [
       "apple-ts",
       "apple-spec",
       "itpc",
       "york-eep",
       "york-uit"
      ]
     },
     {
      "name": "NIST CSF 2.0",
      "where": []
     },
     {
      "name": "ISO 27002",
      "where": []
     },
     {
      "name": "OWASP WSTG & CVSS",
      "where": [
       "projects:security"
      ]
     },
     {
      "name": "Ethical Hacking Fundamentals",
      "where": []
     },
     {
      "name": "SIEM Fundamentals",
      "where": []
     },
     {
      "name": "AODA Accessibility",
      "where": [
       "york-uit"
      ]
     },
     {
      "name": "PII Redaction",
      "where": [
       "projects:ai"
      ]
     }
    ]
   },
   {
    "id": "powerplatform",
    "name": "Power Platform & Automation",
    "icon": "⚡",
    "skills": [
     {
      "name": "Power Automate (cloud)",
      "where": [
       "itpc",
       "york-eep",
       "york-uit"
      ]
     },
     {
      "name": "Power Automate Desktop",
      "where": [
       "projects:automation"
      ]
     },
     {
      "name": "Power Platform (PL-900)",
      "where": []
     },
     {
      "name": "Copilot Studio",
      "where": []
     },
     {
      "name": "Teams Integrations & Alerts",
      "where": [
       "york-eep",
       "projects:reporting"
      ]
     },
     {
      "name": "Slack Automations & Connectors",
      "where": [
       "itpc"
      ]
     },
     {
      "name": "Excel Dashboards",
      "where": [
       "itpc",
       "york-eep"
      ]
     }
    ]
   },
   {
    "id": "ai",
    "name": "AI & LLMs",
    "icon": "🤖",
    "skills": [
     {
      "name": "Claude Code",
      "where": [
       "itpc",
       "projects:ai",
       "projects:automation",
       "projects:reporting",
       "projects:docs"
      ]
     },
     {
      "name": "OpenAI Codex",
      "where": [
       "projects:ai",
       "projects:experimental"
      ]
     },
     {
      "name": "ChatGPT",
      "where": [
       "itpc",
       "projects:automation"
      ]
     },
     {
      "name": "RAG Pipelines",
      "where": [
       "itpc",
       "projects:ai"
      ]
     },
     {
      "name": "Hybrid Retrieval (BM25 + RRF)",
      "where": [
       "projects:ai"
      ]
     },
     {
      "name": "CrossEncoder Reranking",
      "where": [
       "projects:ai"
      ]
     },
     {
      "name": "ChromaDB",
      "where": [
       "projects:ai"
      ]
     },
     {
      "name": "Ollama / Local LLMs",
      "where": [
       "itpc",
       "projects:ai"
      ]
     },
     {
      "name": "pgvector / HNSW",
      "where": [
       "projects:ai"
      ]
     },
     {
      "name": "Multi-Agent Systems",
      "where": [
       "projects:ai"
      ]
     },
     {
      "name": "MCP",
      "where": [
       "projects:ai"
      ]
     },
     {
      "name": "LLM Answer Verification",
      "where": [
       "projects:ai"
      ]
     },
     {
      "name": "Whisper / pyannote",
      "where": [
       "projects:ai"
      ]
     },
     {
      "name": "QLoRA Fine-Tuning",
      "where": [
       "projects:ai"
      ]
     },
     {
      "name": "Prompt Engineering",
      "where": [
       "itpc",
       "projects:ai"
      ]
     },
     {
      "name": "Agentic / Spec-Driven Workflows",
      "where": [
       "projects:ai",
       "projects:automation",
       "projects:reporting"
      ]
     },
     {
      "name": "Claude Code Plugins & Skills",
      "where": [
       "projects:ai"
      ]
     },
     {
      "name": "Microsoft 365 Copilot",
      "where": []
     },
     {
      "name": "AI Enablement & Training",
      "where": [
       "itpc"
      ]
     },
     {
      "name": "Base44",
      "where": []
     }
    ]
   },
   {
    "id": "scripting",
    "name": "Automation & Scripting",
    "icon": "⚙️",
    "skills": [
     {
      "name": "Python",
      "where": [
       "itpc",
       "projects:ai",
       "projects:automation",
       "projects:reporting",
       "projects:docs"
      ]
     },
     {
      "name": "PowerShell",
      "where": [
       "itpc",
       "projects:ai",
       "projects:systems"
      ]
     },
     {
      "name": "Bash",
      "where": []
     },
     {
      "name": "Windows CMD",
      "where": []
     },
     {
      "name": "Playwright",
      "where": [
       "projects:automation",
       "projects:reporting",
       "projects:ai"
      ]
     },
     {
      "name": "Selenium",
      "where": [
       "projects:automation"
      ]
     },
     {
      "name": "Chrome Extensions (MV3)",
      "where": [
       "projects:automation"
      ]
     },
     {
      "name": "REST APIs",
      "where": [
       "itpc",
       "projects:ai",
       "projects:experimental"
      ]
     },
     {
      "name": "PyInstaller Packaging",
      "where": [
       "projects:automation",
       "projects:reporting"
      ]
     }
    ]
   },
   {
    "id": "data",
    "name": "Data & Reporting",
    "icon": "📊",
    "skills": [
     {
      "name": "SQL / T-SQL",
      "where": [
       "itpc",
       "projects:reporting"
      ]
     },
     {
      "name": "SQL Server",
      "where": [
       "projects:reporting"
      ]
     },
     {
      "name": "PostgreSQL",
      "where": [
       "projects:ai"
      ]
     },
     {
      "name": "SQLite",
      "where": [
       "projects:ai",
       "projects:systems"
      ]
     },
     {
      "name": "pandas & NumPy",
      "where": [
       "projects:reporting",
       "projects:automation"
      ]
     },
     {
      "name": "openpyxl",
      "where": [
       "projects:automation",
       "projects:reporting"
      ]
     },
     {
      "name": "Advanced Excel",
      "where": [
       "itpc",
       "york-eep"
      ]
     },
     {
      "name": "Power BI",
      "where": []
     },
     {
      "name": "Dashboard Development",
      "where": [
       "itpc",
       "york-eep",
       "projects:reporting"
      ]
     },
     {
      "name": "Matplotlib",
      "where": [
       "projects:ai"
      ]
     },
     {
      "name": "Data Visualization (R, MATLAB)",
      "where": []
     },
     {
      "name": "MongoDB",
      "where": []
     },
     {
      "name": "Kafka (fundamentals)",
      "where": []
     }
    ]
   },
   {
    "id": "dev",
    "name": "Software Development",
    "icon": "💻",
    "skills": [
     {
      "name": "Java",
      "where": []
     },
     {
      "name": "JavaScript",
      "where": [
       "projects:automation",
       "projects:web"
      ]
     },
     {
      "name": "TypeScript",
      "where": [
       "projects:ai"
      ]
     },
     {
      "name": "C / C++",
      "where": []
     },
     {
      "name": "PHP",
      "where": [
       "projects:web"
      ]
     },
     {
      "name": "HTML & CSS",
      "where": [
       "projects:docs",
       "projects:web"
      ]
     },
     {
      "name": "React",
      "where": []
     },
     {
      "name": "Next.js",
      "where": [
       "projects:ai"
      ]
     },
     {
      "name": "FastAPI",
      "where": [
       "projects:ai"
      ]
     },
     {
      "name": "Spring & Hibernate",
      "where": []
     },
     {
      "name": "PySide6 / Qt",
      "where": [
       "projects:automation",
       "projects:reporting",
       "projects:ai"
      ]
     },
     {
      "name": "Tkinter / CustomTkinter",
      "where": [
       "projects:automation",
       "projects:reporting",
       "projects:ai"
      ]
     },
     {
      "name": "C# / .NET / ASP.NET Core",
      "where": [
       "projects:ai"
      ]
     },
     {
      "name": "pytest & TDD",
      "where": [
       "projects:ai",
       "projects:automation",
       "projects:reporting",
       "projects:docs"
      ]
     },
     {
      "name": "Git & GitHub",
      "where": [
       "projects:ai",
       "projects:automation",
       "projects:reporting"
      ]
     },
     {
      "name": "Docker",
      "where": []
     },
     {
      "name": "VS Code",
      "where": []
     }
    ]
   },
   {
    "id": "project",
    "name": "Project & Business Systems",
    "icon": "📋",
    "skills": [
     {
      "name": "Project Coordination",
      "where": [
       "itpc",
       "york-eep",
       "york-uit"
      ]
     },
     {
      "name": "Technology Rollouts",
      "where": [
       "itpc",
       "york-eep",
       "york-uit"
      ]
     },
     {
      "name": "Requirements Gathering",
      "where": [
       "itpc",
       "york-eep",
       "york-uit"
      ]
     },
     {
      "name": "Stakeholder & Vendor Management",
      "where": [
       "itpc",
       "york-eep",
       "york-uit"
      ]
     },
     {
      "name": "RAID / Risk & Issue Tracking",
      "where": [
       "itpc",
       "york-uit"
      ]
     },
     {
      "name": "Status Reporting",
      "where": [
       "itpc",
       "york-uit"
      ]
     },
     {
      "name": "Meeting Facilitation & Minutes",
      "where": [
       "itpc",
       "york-uit"
      ]
     },
     {
      "name": "Process Improvement",
      "where": [
       "itpc",
       "york-eep",
       "york-uit"
      ]
     },
     {
      "name": "SaaS / Vendor Evaluation",
      "where": [
       "itpc",
       "york-eep"
      ]
     },
     {
      "name": "Agile",
      "where": []
     },
     {
      "name": "Microsoft Project",
      "where": []
     }
    ]
   },
   {
    "id": "docs",
    "name": "Documentation & Training",
    "icon": "📚",
    "skills": [
     {
      "name": "SOPs & Runbooks",
      "where": [
       "itpc",
       "york-eep",
       "york-uit"
      ]
     },
     {
      "name": "Knowledge-Base Articles",
      "where": [
       "itpc",
       "york-uit",
       "projects:docs"
      ]
     },
     {
      "name": "Technical Writing",
      "where": [
       "york-uit",
       "projects:docs"
      ]
     },
     {
      "name": "End-User Training",
      "where": [
       "apple-ts",
       "apple-spec",
       "itpc",
       "york-eep",
       "york-uit"
      ]
     },
     {
      "name": "Presentations & Demos",
      "where": [
       "itpc",
       "york-eep"
      ]
     },
     {
      "name": "Functional Specifications",
      "where": [
       "projects:docs"
      ]
     },
     {
      "name": "Accessible Documentation (AODA)",
      "where": [
       "york-uit"
      ]
     }
    ]
   },
   {
    "id": "professional",
    "name": "Professional Skills",
    "icon": "🤝",
    "skills": [
     {
      "name": "Customer Service",
      "where": [
       "apple-ts",
       "apple-spec"
      ]
     },
     {
      "name": "Clear Technical Communication",
      "where": [
       "apple-ts",
       "apple-spec",
       "itpc",
       "york-eep",
       "york-uit"
      ]
     },
     {
      "name": "Problem Solving",
      "where": [
       "apple-ts",
       "apple-spec",
       "itpc",
       "york-eep",
       "york-uit"
      ]
     },
     {
      "name": "Prioritization",
      "where": [
       "apple-ts",
       "apple-spec",
       "itpc"
      ]
     },
     {
      "name": "Cross-Functional Collaboration",
      "where": [
       "itpc",
       "york-eep",
       "york-uit"
      ]
     },
     {
      "name": "Ownership & Initiative",
      "where": [
       "apple-ts",
       "apple-spec",
       "itpc"
      ]
     },
     {
      "name": "Coaching & Mentoring",
      "where": [
       "apple-ts",
       "apple-spec",
       "york-eep"
      ]
     },
     {
      "name": "Continuous Learning",
      "where": []
     }
    ]
   }
  ]
 },
 "experience": {
  "highlights": [
   {
    "value": "1,000+",
    "label": "concurrent SLA-driven tickets managed"
   },
   {
    "value": "250+",
    "label": "Windows & macOS users supported"
   },
   {
    "value": "100%+",
    "label": "YoY program admissions growth supported"
   },
   {
    "value": "Several → 1",
    "label": "staff needed after Power Automate workflows"
   },
   {
    "value": "99.99%",
    "label": "demo-device fleet uptime"
   },
   {
    "value": "🏆",
    "label": "Apple Applause Award"
   }
  ],
  "roles": [
   {
    "id": "apple-ts",
    "company": "Apple",
    "team": "Retail",
    "title": "Technical Specialist",
    "start": "2026-08",
    "end": "Present",
    "city": "Burlington, ON",
    "context": "Tier 1/2 technical support for Apple hardware, software and services in a high-volume store.",
    "themes": [
     {
      "name": "Support",
      "bullets": [
       "Provide Tier 1/2 frontline support for Apple hardware, macOS, iOS/iPadOS, accounts, connectivity, accessories and peripherals; perform structured diagnostics, resolve at first contact where possible, and escalate complex break-fix cases through established service workflows.",
       "Triage and manage customer queues with rapid initial troubleshooting, separating issues that express diagnostics can resolve from those needing deeper investigation, to keep service flowing.",
       "Set up, configure, update and restore laptops, desktops and mobile devices; support data backup/restore, software recovery, Apple ID/account access, Wi-Fi, VPN/remote access and device migration."
      ]
     },
     {
      "name": "Systems & Access",
      "bullets": [
       "Support MDM-managed devices and endpoint security controls, including enrollment, configuration profiles, restrictions, encryption/security settings and lockdown conditions, while following privacy and security procedures.",
       "Troubleshoot account access, MFA, software, Wi-Fi, Bluetooth, device and peripheral issues, escalating administration-level or security-sensitive changes through the right channels.",
       "Troubleshoot and maintain internal technology, printers and devices used by the team, keeping store operations reliable."
      ]
     },
     {
      "name": "Documentation & Training",
      "bullets": [
       "Document symptoms, diagnostic results, device and warranty status, troubleshooting performed and next steps for clean handoffs and follow-up.",
       "Lead short team knowledge-sharing sessions on recurring technical issues, service updates and setup workflows; coach users and newer teammates on structured troubleshooting and secure device/account practices."
      ]
     },
     {
      "name": "Customer Experience",
      "bullets": [
       "Adapt technical explanations to users with very different levels of confidence, owning complex situations through to next steps.",
       "Maintain strong customer satisfaction and Net Promoter Score performance; **recognized with an Apple Applause Award** for performance and customer service."
      ]
     }
    ],
    "tools": [
     "macOS",
     "iOS/iPadOS",
     "MDM",
     "Apple diagnostics",
     "Apple ID",
     "Wi-Fi/VPN",
     "Service workflows"
    ],
    "metrics": [
     "Apple Applause Award",
     "Tier 1/2"
    ]
   },
   {
    "id": "itpc",
    "company": "Datasoft Global Technologies",
    "team": "Fintech software services",
    "title": "IT Project Coordinator",
    "start": "2025-11",
    "end": "Present",
    "city": "Markham, ON",
    "context": "IT support, project coordination and AI enablement for a fintech/FX software company with clients and teams across the U.S., U.K., Australia and Malaysia.",
    "themes": [
     {
      "name": "Support",
      "bullets": [
       "Manage **1,000+ concurrent SLA-driven JIRA/ITSM tickets** and client/employee inquiries across calls, email and ticketing; triage by impact and urgency, resolve Windows, application, account-access, MFA, connectivity and SaaS issues, and own escalations through closure.",
       "Provide production and business-application support in a fintech/FX environment: investigate issues with SQL, logs and structured root-cause analysis, deliver workarounds, and coordinate long-term fixes with Development, infrastructure teams and vendors.",
       "Troubleshoot Windows endpoints, printers and peripherals using remote-support and device-management tools, keeping incident records accurate and notifying stakeholders of recurring or systemic issues."
      ]
     },
     {
      "name": "Systems & Access",
      "bullets": [
       "Administer Microsoft 365 (SharePoint, Outlook, Teams, Exchange Online), Google Workspace, Slack and internal SaaS platforms; provision and deprovision accounts, permissions and MFA with role-based access and least privilege.",
       "Manage the endpoint lifecycle from hardware ordering and Windows laptop/desktop configuration through software installation, delivery, asset and ownership tracking, refresh and offboarding.",
       "Support AML, security, regulatory and client governance requirements through accurate records, confidentiality and escalation of compliance concerns."
      ]
     },
     {
      "name": "Automation & AI",
      "bullets": [
       "Took a privacy-sensitive **local RAG prototype** through measured R&D to a **production, client-facing API** with deterministic checks and a fact-checked AI review step, deployed on **AWS EC2 (Windows Server) behind Cloudflare** with a hardened one-click installer and an admin app.",
       "Independently designed and set up **privacy-sensitive local AI infrastructure** and RAG-based internal knowledge tools for confidential use cases; owned requirements, prototyping, testing, documentation and iteration with developers.",
       "Lead AI enablement: identify practical use cases, build presentations and demos, mentor teams on adoption, translate operational needs into technical requirements, and secure stakeholder buy-in for AI-enabled workflows.",
       "Build AI-, Python-, SQL-, REST- and Power Automate-based tooling plus Slack automations and connectors for reminders, reporting and repetitive tasks, reducing manual coordination across support and project work.",
       "Research SaaS and emerging AI tools against business requirements (capabilities, integrations, data handling, security, cost) and present recommendations."
      ]
     },
     {
      "name": "Coordination & Delivery",
      "bullets": [
       "Coordinate day-to-day delivery of fintech IT projects, technology implementations, AI initiatives, equipment deployments and training: work plans, schedules, milestones, dependencies, risks and action trackers.",
       "Schedule and facilitate client and internal meetings; record decisions and action items, confirm owners and deadlines, and communicate progress, blockers and next steps.",
       "Coordinate UAT, releases, deployments and post-change validation for internal systems and workflow solutions.",
       "Lead service-improvement work by finding workflow bottlenecks and building CRM, asset-management, time-ledger, reporting and dashboard tools that make queues and priorities visible."
      ]
     },
     {
      "name": "Documentation & Training",
      "bullets": [
       "Maintain SOPs, runbooks, knowledge-base articles, user guides, status reports and audit-ready incident and change records.",
       "Train new team members and users on support workflows, troubleshooting, platform use and escalation procedures."
      ]
     }
    ],
    "tools": [
     "JIRA / JSM",
     "ServiceNow",
     "Microsoft 365",
     "Google Workspace",
     "Slack",
     "SQL",
     "Python",
     "PowerShell",
     "Power Automate",
     "Claude Code",
     "Local LLMs / RAG",
     "FastAPI",
     "AWS EC2",
     "Cloudflare",
     "Remote support tools"
    ],
    "metrics": [
     "1,000+ concurrent tickets",
     "4 regions supported"
    ]
   },
   {
    "id": "york-eep",
    "company": "York University",
    "team": "Educational & Employer Partnerships",
    "title": "Business Systems Coordinator",
    "start": "2024-11",
    "end": "2025-11",
    "city": "Markham, ON",
    "context": "Business systems, CRM and IT support for a university partnerships office during a period of rapid program growth.",
    "themes": [
     {
      "name": "Support",
      "bullets": [
       "Provided first-line help desk and on-site/remote support for **250+ Windows 11 and macOS users**: CRM, Microsoft 365, Google Workspace, authentication/MFA, account access, applications, printers, A/V, VPN and Wi-Fi/Ethernet, documenting incidents and escalating infrastructure issues.",
       "Served as the go-to IT contact for employer and student events on- and off-site, setting up and troubleshooting laptops, A/V, peripherals and connectivity in real time."
      ]
     },
     {
      "name": "Systems & Access",
      "bullets": [
       "Independently led an **end-to-end CRM rollout** (Orbis) from requirements gathering and vendor evaluation through configuration, UAT, documentation, training, launch and continuous improvement.",
       "Led a **VoIP phone-system rollout** for student outreach: configured user access, devices and calling settings, wrote user guides and resolved routing and integration issues.",
       "Maintained role-based access, permissions, hardware asset inventory, provisioning records and audit-ready documentation for privacy-conscious, reliable operations."
      ]
     },
     {
      "name": "Automation & Reporting",
      "bullets": [
       "Designed Power Automate workflows for resume downloading and sorting, post-event data funneling, sheet clean-up and auto-alerting, **reducing the work from several staff members to one** and improving audit visibility.",
       "Built an Engagement Tracker and live leadership dashboards in Excel and Power Automate, with data validation, permission controls and conversion KPIs, to support data-driven decisions.",
       "Tracked the outreach funnel end to end and tailored messaging to students and employers, supporting **100%+ year-over-year growth in Digital Technologies program admissions**."
      ]
     },
     {
      "name": "Coordination & Delivery",
      "bullets": [
       "Coordinated **10+ employer info sessions and campus events**: logistics, communications, secure meeting setups, and attendance and engagement analysis.",
       "Liaised with platform vendors, IT, Admissions, leadership and employer partners to align requirements, schedules, CRM enhancements and secure file sharing.",
       "Hosted hands-on workshops and technology demos for the Digital Technologies programs, and partnered with the university makerspace on a hands-on learning activity and printed promotional materials."
      ]
     },
     {
      "name": "Documentation & Training",
      "bullets": [
       "Trained staff on CRM, VoIP and collaboration tools; wrote setup guides, process guides and SOPs.",
       "Led and coached work-study students on onboarding, task delegation, secure data handling and privacy-aware communication."
      ]
     }
    ],
    "tools": [
     "Orbis CRM",
     "Power Automate",
     "Excel",
     "Microsoft 365",
     "Google Workspace",
     "VoIP",
     "ServiceNow",
     "Jira"
    ],
    "metrics": [
     "250+ users",
     "100%+ YoY admissions",
     "several staff → 1",
     "10+ events"
    ]
   },
   {
    "id": "apple-spec",
    "company": "Apple",
    "team": "Retail",
    "title": "Specialist",
    "start": "2024-06",
    "end": "2026-08",
    "city": "Burlington, ON",
    "context": "High-volume customer and technical support across Apple products, launches and peak periods.",
    "themes": [
     {
      "name": "Support",
      "bullets": [
       "Delivered high-volume frontline support for Mac, iPhone and iPad hardware, software, accounts, connectivity, data transfers and peripherals during product launches and peak retail periods.",
       "Provisioned and configured Mac, iPhone and iPad devices, identifying MDM enrollment states, management profiles and organizational restrictions before escalating administration-level changes.",
       "Operated and troubleshot POS systems, printers, peripherals and transaction technology while handling complex purchases, returns and escalations."
      ]
     },
     {
      "name": "Systems & Devices",
      "bullets": [
       "Managed in-store demo devices with device-management tools, keeping content and updates current and audit-ready and sustaining **99.99% uptime across the demo fleet**."
      ]
     },
     {
      "name": "Customer Experience",
      "bullets": [
       "Consulted with consumers and small-business customers on technology needs, introduced AI features in product sessions, and connected qualified businesses with the Apple Business team.",
       "Logged detailed, audit-ready service records and escalations through structured Apple workflows.",
       "Consistently recognized for communication, teamwork, customer experience, 5-star feedback and strong Net Promoter Score."
      ]
     }
    ],
    "tools": [
     "macOS",
     "iOS/iPadOS",
     "MDM",
     "POS",
     "Device management"
    ],
    "metrics": [
     "99.99% demo-fleet uptime",
     "5-star feedback"
    ]
   },
   {
    "id": "york-uit",
    "company": "York University",
    "team": "University Information Technology",
    "title": "Special Projects Assistant",
    "start": "2023-05",
    "end": "2024-08",
    "city": "North York, ON",
    "context": "Project support for university-wide technology rollouts, training and documentation.",
    "themes": [
     {
      "name": "Support",
      "bullets": [
       "Provided VPN, Wi-Fi, connectivity and remote support during a university-wide app rollout, helping maintain **99.9% service uptime** during rollout activity.",
       "Provided on-site break-fix support for computers, projectors, networking, printers and peripherals, coordinating replacement or escalation."
      ]
     },
     {
      "name": "Coordination & Delivery",
      "bullets": [
       "Supported university-wide SaaS rollouts involving Salesforce and ChangeScout: requirements, UAT, software deployment, issues, action items and stakeholder follow-ups across IT, project managers, vendors and business users.",
       "Scheduled project meetings and recorded agendas, minutes, decisions, risks, owners and deadlines, escalating blockers that affected rollout progress."
      ]
     },
     {
      "name": "Automation & Reporting",
      "bullets": [
       "Designed Power Automate workflows to standardize recurring check processes that previously needed manual review.",
       "Built Power Automate processes for cross-departmental updates and training tracking, supporting **100% training completion** across departments."
      ]
     },
     {
      "name": "Documentation & Training",
      "bullets": [
       "Created AODA-aligned SOPs, knowledge-base articles, step-by-step PowerPoint guides, visual training modules and Zoom walkthroughs for non-technical users.",
       "**Recognized with a York University innovation award** for practical process improvements."
      ]
     }
    ],
    "tools": [
     "Salesforce",
     "ChangeScout",
     "Power Automate",
     "Microsoft 365",
     "VPN",
     "Zoom"
    ],
    "metrics": [
     "99.9% uptime",
     "100% training completion",
     "innovation award"
    ]
   }
  ],
  "education": {
   "degree": "Honours Bachelor of Arts, Information Technology",
   "school": "York University",
   "city": "North York, ON",
   "graduated": "2025-08",
   "projects": [
    {
     "name": "Data Visualization in R and MATLAB",
     "summary": "Exploratory analysis and charting of real datasets in two analytical environments."
    },
    {
     "name": "Dynamic Web App with MongoDB",
     "summary": "A full-stack web application backed by a document database."
    },
    {
     "name": "Technical Writing ePortfolio",
     "summary": "A portfolio of user guides, procedures and technical documents written for non-technical readers."
    },
    {
     "name": "Design Patterns & Object-Oriented Programming",
     "summary": "Applied Gang-of-Four patterns and OOP design in Java."
    }
   ]
  },
  "beyond": [
   "Home lab (routers, Ethernet, wireless, network security basics)",
   "3D printing (Cura, Bambu Studio, Chitubox, Tinkercad)",
   "Arduino & ESP32 prototyping",
   "RFID and custom circuits",
   "Soldering & hardware repair"
  ]
 },
 "certs": [
  {
   "name": "Apple Certified Support Technician",
   "issuer": "Apple",
   "date": "2026-08-30",
   "status": "earned",
   "file": "apple/apple-certified-support-technician.pdf",
   "thumb": "thumbnails/apple-certified-support-technician.png",
   "verify": null,
   "group": "IT Support",
   "key": true
  },
  {
   "name": "Microsoft Certified: Azure Fundamentals (AZ-900)",
   "issuer": "Microsoft",
   "date": "2026-09-06",
   "status": "earned",
   "file": "microsoft/azure-fundamentals-az-900.pdf",
   "thumb": "thumbnails/azure-fundamentals-az-900.png",
   "verify": "https://learn.microsoft.com/en-ca/users/abdulkhatri-4075/credentials/6165c24a5686fcbd",
   "group": "Cloud",
   "key": true
  },
  {
   "name": "Microsoft Certified: Power Platform Fundamentals (PL-900)",
   "issuer": "Microsoft",
   "date": "2026-09-17",
   "status": "earned",
   "file": "microsoft/power-platform-fundamentals-pl-900.pdf",
   "thumb": "thumbnails/power-platform-fundamentals-pl-900.png",
   "verify": "https://learn.microsoft.com/en-ca/users/abdulkhatri-4075/credentials/56886534f43945a9",
   "group": "Automation",
   "key": true
  },
  {
   "name": "Getting Started with AWS Cloud Essentials",
   "issuer": "AWS",
   "date": null,
   "status": "earned",
   "file": "aws/getting-started-with-aws-cloud-essentials.pdf",
   "thumb": "thumbnails/getting-started-with-aws-cloud-essentials.png",
   "verify": null,
   "group": "Cloud",
   "key": false
  },
  {
   "name": "AWS Technical Essentials",
   "issuer": "AWS",
   "date": null,
   "status": "earned",
   "file": "aws/aws-technical-essentials.pdf",
   "thumb": "thumbnails/aws-technical-essentials.png",
   "verify": null,
   "group": "Cloud",
   "key": true
  },
  {
   "name": "AWS Shared Responsibility Model",
   "issuer": "AWS",
   "date": null,
   "status": "earned",
   "file": "aws/aws-shared-responsibility-model.pdf",
   "thumb": "thumbnails/aws-shared-responsibility-model.png",
   "verify": null,
   "group": "Cloud",
   "key": false
  },
  {
   "name": "Introduction to Amazon EC2",
   "issuer": "AWS",
   "date": null,
   "status": "earned",
   "file": "aws/introduction-to-amazon-ec2.pdf",
   "thumb": "thumbnails/introduction-to-amazon-ec2.png",
   "verify": null,
   "group": "Cloud",
   "key": false
  },
  {
   "name": "Introduction to Amazon S3",
   "issuer": "AWS",
   "date": null,
   "status": "earned",
   "file": "aws/introduction-to-amazon-simple-storage-services.pdf",
   "thumb": "thumbnails/introduction-to-amazon-simple-storage-services.png",
   "verify": null,
   "group": "Cloud",
   "key": false
  },
  {
   "name": "Introduction to Amazon VPC",
   "issuer": "AWS",
   "date": null,
   "status": "earned",
   "file": "aws/introduction-to-amazon-vpc.pdf",
   "thumb": "thumbnails/introduction-to-amazon-vpc.png",
   "verify": null,
   "group": "Cloud",
   "key": false
  },
  {
   "name": "Introduction to AWS IAM",
   "issuer": "AWS",
   "date": null,
   "status": "earned",
   "file": "aws/introduction-to-aws-identity-and-access-management.pdf",
   "thumb": "thumbnails/introduction-to-aws-identity-and-access-management.png",
   "verify": null,
   "group": "Cloud",
   "key": false
  },
  {
   "name": "Introduction to AWS Lambda",
   "issuer": "AWS",
   "date": null,
   "status": "earned",
   "file": "aws/introduction-to-aws-lambda.pdf",
   "thumb": "thumbnails/introduction-to-aws-lambda.png",
   "verify": null,
   "group": "Cloud",
   "key": false
  },
  {
   "name": "Introduction to AWS Solutions",
   "issuer": "AWS",
   "date": null,
   "status": "earned",
   "file": "aws/introduction-to-aws-solutions.pdf",
   "thumb": "thumbnails/introduction-to-aws-solutions.png",
   "verify": null,
   "group": "Cloud",
   "key": false
  },
  {
   "name": "AWS Free Tier: Introduction to Managing Services",
   "issuer": "AWS",
   "date": null,
   "status": "earned",
   "file": "aws/free-tier-introduction-to-managing-services.pdf",
   "thumb": "thumbnails/free-tier-introduction-to-managing-services.png",
   "verify": null,
   "group": "Cloud",
   "key": false
  },
  {
   "name": "Migrating VMware Workloads to AWS",
   "issuer": "AWS",
   "date": null,
   "status": "earned",
   "file": "aws/migrating-vmware-workloads-to-aws.pdf",
   "thumb": "thumbnails/migrating-vmware-workloads-to-aws.png",
   "verify": null,
   "group": "Cloud",
   "key": false
  },
  {
   "name": "Job Roles in the Cloud",
   "issuer": "AWS",
   "date": null,
   "status": "earned",
   "file": "aws/job-roles-in-the-cloud.pdf",
   "thumb": "thumbnails/job-roles-in-the-cloud.png",
   "verify": null,
   "group": "Cloud",
   "key": false
  },
  {
   "name": "Cloud First Steps",
   "issuer": "AWS",
   "date": null,
   "status": "earned",
   "file": "aws/simulearn-cloud-practitioner/courses/aws-simulearn-cloud-first-steps.pdf",
   "thumb": "thumbnails/courses-aws-simulearn-cloud-first-steps.png",
   "verify": null,
   "group": "Cloud",
   "key": false
  },
  {
   "name": "Cloud Computing Essentials",
   "issuer": "AWS",
   "date": null,
   "status": "earned",
   "file": "aws/simulearn-cloud-practitioner/courses/aws-simulearn-cloud-computing-essentials.pdf",
   "thumb": "thumbnails/courses-aws-simulearn-cloud-computing-essentials.png",
   "verify": null,
   "group": "Cloud",
   "key": false
  },
  {
   "name": "Computing Solutions",
   "issuer": "AWS",
   "date": null,
   "status": "earned",
   "file": "aws/simulearn-cloud-practitioner/courses/aws-simulearn-computing-solutions.pdf",
   "thumb": "thumbnails/courses-aws-simulearn-computing-solutions.png",
   "verify": null,
   "group": "Cloud",
   "key": false
  },
  {
   "name": "Networking Concepts",
   "issuer": "AWS",
   "date": null,
   "status": "earned",
   "file": "aws/simulearn-cloud-practitioner/courses/aws-simulearn-networking-concepts.pdf",
   "thumb": "thumbnails/courses-aws-simulearn-networking-concepts.png",
   "verify": null,
   "group": "Cloud",
   "key": false
  },
  {
   "name": "Connecting VPCs",
   "issuer": "AWS",
   "date": null,
   "status": "earned",
   "file": "aws/simulearn-cloud-practitioner/courses/aws-simulearn-connecting-vpcs.pdf",
   "thumb": "thumbnails/courses-aws-simulearn-connecting-vpcs.png",
   "verify": null,
   "group": "Cloud",
   "key": false
  },
  {
   "name": "Core Security Concepts",
   "issuer": "AWS",
   "date": null,
   "status": "earned",
   "file": "aws/simulearn-cloud-practitioner/courses/aws-simulearn-core-security-concepts.pdf",
   "thumb": "thumbnails/courses-aws-simulearn-core-security-concepts.png",
   "verify": null,
   "group": "Cloud",
   "key": false
  },
  {
   "name": "Databases in Practice",
   "issuer": "AWS",
   "date": null,
   "status": "earned",
   "file": "aws/simulearn-cloud-practitioner/courses/aws-simulearn-databases-in-practice.pdf",
   "thumb": "thumbnails/courses-aws-simulearn-databases-in-practice.png",
   "verify": null,
   "group": "Cloud",
   "key": false
  },
  {
   "name": "First NoSQL Database",
   "issuer": "AWS",
   "date": null,
   "status": "earned",
   "file": "aws/simulearn-cloud-practitioner/courses/aws-simulearn-first-nosql-database.pdf",
   "thumb": "thumbnails/courses-aws-simulearn-first-nosql-database.png",
   "verify": null,
   "group": "Cloud",
   "key": false
  },
  {
   "name": "File Systems in the Cloud",
   "issuer": "AWS",
   "date": null,
   "status": "earned",
   "file": "aws/simulearn-cloud-practitioner/courses/aws-simulearn-file-systems-in-the-cloud.pdf",
   "thumb": "thumbnails/courses-aws-simulearn-file-systems-in-the-cloud.png",
   "verify": null,
   "group": "Cloud",
   "key": false
  },
  {
   "name": "Highly Available Web Applications",
   "issuer": "AWS",
   "date": null,
   "status": "earned",
   "file": "aws/simulearn-cloud-practitioner/courses/aws-simulearn-highly-available-web-applications.pdf",
   "thumb": "thumbnails/courses-aws-simulearn-highly-available-web-applications.png",
   "verify": null,
   "group": "Cloud",
   "key": false
  },
  {
   "name": "Auto-Healing and Scaling Applications",
   "issuer": "AWS",
   "date": null,
   "status": "earned",
   "file": "aws/simulearn-cloud-practitioner/courses/aws-simulearn-auto-healing-and-scaling-applications.pdf",
   "thumb": "thumbnails/courses-aws-simulearn-auto-healing-and-scaling-applications.png",
   "verify": null,
   "group": "Cloud",
   "key": false
  },
  {
   "name": "Cloud Economics",
   "issuer": "AWS",
   "date": null,
   "status": "earned",
   "file": "aws/simulearn-cloud-practitioner/courses/aws-simulearn-cloud-economics.pdf",
   "thumb": "thumbnails/courses-aws-simulearn-cloud-economics.png",
   "verify": null,
   "group": "Cloud",
   "key": false
  },
  {
   "name": "Introduction to AWS Management Console",
   "issuer": "AWS",
   "date": null,
   "status": "earned",
   "file": "aws/account-setup-learning-plan/courses/introduction-to-aws-management-console.pdf",
   "thumb": "thumbnails/courses-introduction-to-aws-management-console.png",
   "verify": null,
   "group": "Cloud",
   "key": false
  },
  {
   "name": "IAM — Basics",
   "issuer": "AWS",
   "date": null,
   "status": "earned",
   "file": "aws/account-setup-learning-plan/courses/aws-identity-and-access-management-basics.pdf",
   "thumb": "thumbnails/courses-aws-identity-and-access-management-basics.png",
   "verify": null,
   "group": "Cloud",
   "key": false
  },
  {
   "name": "IAM — Architecture and Terminology",
   "issuer": "AWS",
   "date": null,
   "status": "earned",
   "file": "aws/account-setup-learning-plan/courses/aws-identity-and-access-management-architecture-and-terminology.pdf",
   "thumb": "thumbnails/courses-aws-identity-and-access-management-architecture-and-terminology.png",
   "verify": null,
   "group": "Cloud",
   "key": false
  },
  {
   "name": "IAM — Troubleshooting",
   "issuer": "AWS",
   "date": null,
   "status": "earned",
   "file": "aws/account-setup-learning-plan/courses/aws-identity-and-access-management-iam-troubleshooting.pdf",
   "thumb": "thumbnails/courses-aws-identity-and-access-management-iam-troubleshooting.png",
   "verify": null,
   "group": "Cloud",
   "key": false
  },
  {
   "name": "AWS Billing and Cost Management",
   "issuer": "AWS",
   "date": null,
   "status": "earned",
   "file": "aws/account-setup-learning-plan/courses/aws-billing-and-cost-management.pdf",
   "thumb": "thumbnails/courses-aws-billing-and-cost-management.png",
   "verify": null,
   "group": "Cloud",
   "key": false
  },
  {
   "name": "Security Hub CSPM — Getting Started",
   "issuer": "AWS",
   "date": null,
   "status": "earned",
   "file": "aws/account-setup-learning-plan/courses/aws-security-hub-cspm-getting-started.pdf",
   "thumb": "thumbnails/courses-aws-security-hub-cspm-getting-started.png",
   "verify": null,
   "group": "Cloud",
   "key": false
  },
  {
   "name": "AWS Free Tier — Introduction to Monitoring Services",
   "issuer": "AWS",
   "date": null,
   "status": "earned",
   "file": "aws/account-setup-learning-plan/courses/aws-free-tier-ntroduction-to-monitoring-services.pdf",
   "thumb": "thumbnails/courses-aws-free-tier-ntroduction-to-monitoring-services.png",
   "verify": null,
   "group": "Cloud",
   "key": false
  },
  {
   "name": "Claude 101",
   "issuer": "Anthropic",
   "date": null,
   "status": "earned",
   "file": "anthropic/claude-101.pdf",
   "thumb": "thumbnails/claude-101.png",
   "verify": null,
   "group": "AI",
   "key": false
  },
  {
   "name": "Claude Code 101",
   "issuer": "Anthropic",
   "date": null,
   "status": "earned",
   "file": "anthropic/claude-code-101.pdf",
   "thumb": "thumbnails/claude-code-101.png",
   "verify": null,
   "group": "AI",
   "key": true
  },
  {
   "name": "Introduction to Claude Cowork",
   "issuer": "Anthropic",
   "date": null,
   "status": "earned",
   "file": "anthropic/introduction-to-claude-cowork.pdf",
   "thumb": "thumbnails/introduction-to-claude-cowork.png",
   "verify": null,
   "group": "AI",
   "key": false
  },
  {
   "name": "Introduction to Cybersecurity",
   "issuer": "Cisco",
   "date": null,
   "status": "earned",
   "file": "cisco/introduction-to-cybersecurity.pdf",
   "thumb": "thumbnails/introduction-to-cybersecurity.png",
   "verify": null,
   "group": "Security & Networking",
   "key": true
  },
  {
   "name": "Network Support and Security",
   "issuer": "Cisco",
   "date": null,
   "status": "earned",
   "file": "cisco/network-support-and-security.pdf",
   "thumb": "thumbnails/network-support-and-security.png",
   "verify": null,
   "group": "Security & Networking",
   "key": true
  },
  {
   "name": "IT Customer Support Basics",
   "issuer": "Cisco",
   "date": null,
   "status": "earned",
   "file": "cisco/it-customer-support-basics.pdf",
   "thumb": "thumbnails/it-customer-support-basics.png",
   "verify": null,
   "group": "Security & Networking",
   "key": true
  },
  {
   "name": "Learn Ethical Hacking From Scratch",
   "issuer": "Udemy",
   "date": null,
   "status": "earned",
   "file": "udemy/learn-ethical-hacking-from-scratch.pdf",
   "thumb": "thumbnails/learn-ethical-hacking-from-scratch.png",
   "verify": null,
   "group": "Security & Networking",
   "key": true
  },
  {
   "name": "AWS Account Setup Learning Plan",
   "issuer": "AWS",
   "date": null,
   "status": "earned",
   "file": "aws/account-setup-learning-plan/aws-account-setup-learning-plan.pdf",
   "thumb": "thumbnails/account-setup-learning-plan-aws-account-setup-learning-plan.png",
   "verify": null,
   "group": "Cloud",
   "key": false
  },
  {
   "name": "AWS SimuLearn: Cloud Practitioner",
   "issuer": "AWS",
   "date": null,
   "status": "earned",
   "file": "aws/simulearn-cloud-practitioner/aws-simulearn-cloud-practitioner.pdf",
   "thumb": "thumbnails/simulearn-cloud-practitioner-aws-simulearn-cloud-practitioner.png",
   "verify": null,
   "group": "Cloud",
   "key": true
  },
  {
   "name": "Google IT Automation with Python",
   "issuer": "Google",
   "date": null,
   "status": "file-coming-soon",
   "file": null,
   "thumb": null,
   "verify": null,
   "group": "Automation",
   "key": true
  },
  {
   "name": "ITIL Foundation (Version 5)",
   "issuer": "PeopleCert / AXELOS",
   "date": null,
   "status": "in-progress",
   "file": null,
   "thumb": null,
   "verify": null,
   "group": "IT Support",
   "key": false
  }
 ],
 "profile": {
  "name": "Abdul Raqeeb Khatri",
  "headline": "IT Support & Systems · Automation Builder · AI Tinkerer",
  "positioning": "IT Support & Systems professional who automates the boring and builds with AI.",
  "email": "abdulraqeebkhatri310@gmail.com",
  "linkedin": "https://www.linkedin.com/in/abdulraqeebkhatri",
  "github": "https://github.com/Ark310",
  "site": "https://ark310.github.io",
  "stats": {
   "repos": 40,
   "commits": 1332,
   "tests": 6817
  },
  "profileFeatured": [
   "clearscreen",
   "enterprise-knowledge-platform",
   "reporting-tools-suite",
   "knowledge-base-assistant",
   "blns-sanctions-screening-rag",
   "claude-sessions-tracker",
   "weekly-time-reports"
  ],
  "home": {
   "featured": [
    "clearscreen",
    "enterprise-knowledge-platform",
    "reporting-tools-suite"
   ],
   "openTo": "Open to IT support, systems, automation and AI-enablement roles.",
   "typed": [
    "IT Support & Systems",
    "Automation Builder",
    "Building with AI",
    "Apple Certified Support Technician"
   ],
   "pillars": [
    {
     "id": "ai",
     "title": "AI",
     "categories": [
      "ai",
      "experimental"
     ],
     "blurb": "Grounded RAG and AI review that cite their sources and are fact-checked by code, from a local GPU to a production API.",
     "chips": [
      "RAG Pipelines",
      "pgvector / HNSW",
      "Claude Code"
     ]
    },
    {
     "id": "automation",
     "title": "Automation & Reporting",
     "categories": [
      "automation",
      "reporting"
     ],
     "blurb": "Desktop and browser automation that turns repetitive tickets and reports into one click, tested against the originals.",
     "chips": [
      "Python",
      "Playwright",
      "Power Automate (cloud)"
     ]
    },
    {
     "id": "systems",
     "title": "IT Support & Systems",
     "categories": [
      "systems",
      "security",
      "docs",
      "web"
     ],
     "experienceLink": true,
     "blurb": "Tier 1/2 support for 250+ users and 1,000+ SLA tickets, plus the systems, security and documentation work behind it.",
     "chips": [
      "Tier 1/2 Support",
      "macOS Support & Administration",
      "Microsoft Entra ID (Azure AD)"
     ]
    }
   ]
  }
 }
};
