import { EXPERIENCES, PROFILE, PROJECTS, SKILL_GROUPS } from './profile';

export interface VfsFile {
  type: 'file';
  name: string;
  path: string;
  language: 'markdown' | 'cpp' | 'java' | 'python' | 'json' | 'text';
  content: string;
  description: string;
}

export interface VfsDir {
  type: 'dir';
  name: string;
  path: string;
  children: Record<string, VfsNode>;
}

export type VfsNode = VfsFile | VfsDir;

const tinydb = PROJECTS.find((p) => p.id === 'tinydb')!;
const saga = PROJECTS.find((p) => p.id === 'saga')!;
const vulfix = PROJECTS.find((p) => p.id === 'vulfix')!;

export const VFS_ROOT: VfsDir = {
  type: 'dir',
  name: 'sreehitha',
  path: '/home/sreehitha',
  children: {
    'README.md': {
      type: 'file',
      name: 'README.md',
      path: '/home/sreehitha/README.md',
      language: 'markdown',
      description: 'Overview & quick navigation',
      content: `# ${PROFILE.name}

> ${PROFILE.title} • ${PROFILE.location}

${PROFILE.summary}

## Highlights
- **TinyDB**: Crash-safe C++20 SQL engine (6,000+ LOC, B+ Trees, ARIES WAL, MVCC) — 232 randomized crash runs, 0 data loss.
- **Distributed Saga Engine**: Fault-tolerant Java 17 / Spring Boot DAG orchestrator — ~1,900 tasks/sec, 134 ms P99, 0 duplicate claims.
- **VulFix**: Local-LLM (Gemma-3-1B + Ollama) Trivy vulnerability triage agent with automated remediation PRs.

## Education
- ${PROFILE.education.institution} (${PROFILE.education.period})
- ${PROFILE.education.degree} — CGPA: ${PROFILE.education.cgpa}

## Links
- GitHub: ${PROFILE.githubUrl}
- LinkedIn: ${PROFILE.linkedinUrl}
- Email: ${PROFILE.email}
`,
    },
    'skills.json': {
      type: 'file',
      name: 'skills.json',
      path: '/home/sreehitha/skills.json',
      language: 'json',
      description: 'Technical stack & systems skills',
      content: JSON.stringify(
        Object.fromEntries(SKILL_GROUPS.map((g) => [g.category, g.items])),
        null,
        2,
      ),
    },
    'contact.json': {
      type: 'file',
      name: 'contact.json',
      path: '/home/sreehitha/contact.json',
      language: 'json',
      description: 'Contact channels & links',
      content: JSON.stringify(
        {
          name: PROFILE.name,
          role: PROFILE.title,
          location: PROFILE.location,
          email: PROFILE.email,
          phone: PROFILE.phone,
          github: PROFILE.githubUrl,
          linkedin: PROFILE.linkedinUrl,
        },
        null,
        2,
      ),
    },
    'resume.md': {
      type: 'file',
      name: 'resume.md',
      path: '/home/sreehitha/resume.md',
      language: 'markdown',
      description: 'Full Markdown resume',
      content: `# ${PROFILE.name}
${PROFILE.location} | ${PROFILE.phone} | ${PROFILE.email}
GitHub: ${PROFILE.githubUrl} | LinkedIn: ${PROFILE.linkedinUrl}

## Experience
${EXPERIENCES.map(
  (exp) => `### ${exp.role} — ${exp.company} (${exp.period})
${exp.bullets.map((b) => `- ${b}`).join('\n')}`,
).join('\n\n')}

## Projects
${PROJECTS.map(
  (p) => `### ${p.name} — ${p.subtitle} (${p.stack.join(', ')})
${p.bullets.map((b) => `- ${b}`).join('\n')}`,
).join('\n\n')}

## Education
- **${PROFILE.education.institution}** (${PROFILE.education.period}) — ${PROFILE.education.degree}, CGPA: ${PROFILE.education.cgpa}

## Technical Skills
${SKILL_GROUPS.map((g) => `- **${g.category}:** ${g.items.join(', ')}`).join('\n')}
`,
    },
    experience: {
      type: 'dir',
      name: 'experience',
      path: '/home/sreehitha/experience',
      children: Object.fromEntries(
        EXPERIENCES.map((exp) => [
          `${exp.id}.md`,
          {
            type: 'file' as const,
            name: `${exp.id}.md`,
            path: `/home/sreehitha/experience/${exp.id}.md`,
            language: 'markdown' as const,
            description: `${exp.company} — ${exp.role}`,
            content: `# ${exp.role} @ ${exp.company}
**Period:** ${exp.period} | **Location:** ${exp.location}
**Focus:** ${exp.highlight}
**Stack:** ${exp.stack.join(', ')}

${exp.bullets.map((b) => `- ${b}`).join('\n')}
`,
          },
        ]),
      ),
    },
    projects: {
      type: 'dir',
      name: 'projects',
      path: '/home/sreehitha/projects',
      children: {
        tinydb: {
          type: 'dir',
          name: 'tinydb',
          path: '/home/sreehitha/projects/tinydb',
          children: {
            'README.md': {
              type: 'file',
              name: 'README.md',
              path: '/home/sreehitha/projects/tinydb/README.md',
              language: 'markdown',
              description: tinydb.subtitle,
              content: `# ${tinydb.name} — ${tinydb.subtitle}

${tinydb.bullets.map((b) => `- ${b}`).join('\n')}

## Architecture Pipeline
${tinydb.architecture.map((step, i) => `${i + 1}. ${step}`).join('\n')}
`,
            },
            'wal_recovery.cpp': {
              type: 'file',
              name: 'wal_recovery.cpp',
              path: '/home/sreehitha/projects/tinydb/wal_recovery.cpp',
              language: 'cpp',
              description: 'Illustrative ARIES-style WAL & torn-write recovery architecture',
              content: `// TinyDB — Crash-Safe Storage & ARIES-Style WAL Recovery (Concept Spec)
// Engine: 6,000+ LOC C++20 | 232 randomized crash runs -> 0 data loss

#include <cstdint>
#include <vector>

namespace tinydb::recovery {

struct LogRecord {
  uint64_t lsn;
  uint64_t txn_id;
  uint32_t page_id;
  uint32_t checksum; // Torn-write detection per page/record
};

// 1. Analysis -> 2. Redo (repeat history) -> 3. Undo (abort losers)
class WalRecoveryManager {
 public:
  bool verify_page_checksum(uint32_t page_id, uint32_t stored_crc) const;

  void recover(const std::vector<LogRecord>& wal_stream) {
    // Redo phase: replay committed & uncommitted updates where pageLSN < record.lsn
    // Undo phase: roll back active transactions using backward CLR chain
    for (const auto& rec : wal_stream) {
      if (!verify_page_checksum(rec.page_id, rec.checksum)) {
        repair_torn_page_from_wal(rec.page_id, rec.lsn);
      }
    }
  }

 private:
  void repair_torn_page_from_wal(uint32_t page_id, uint64_t up_to_lsn);
};

}  // namespace tinydb::recovery
`,
            },
          },
        },
        'saga-engine': {
          type: 'dir',
          name: 'saga-engine',
          path: '/home/sreehitha/projects/saga-engine',
          children: {
            'README.md': {
              type: 'file',
              name: 'README.md',
              path: '/home/sreehitha/projects/saga-engine/README.md',
              language: 'markdown',
              description: saga.subtitle,
              content: `# ${saga.name}

${saga.bullets.map((b) => `- ${b}`).join('\n')}

## Guarantees
- Zero duplicate claims across 200 concurrent tasks (16 parallel worker slots)
- ~1,900 tasks/sec throughput at 134 ms P99 scheduling latency
- Automatic Saga compensation on failure + AI agent governance
`,
            },
            'OutboxScheduler.java': {
              type: 'file',
              name: 'OutboxScheduler.java',
              path: '/home/sreehitha/projects/saga-engine/OutboxScheduler.java',
              language: 'java',
              description: 'Illustrative SKIP LOCKED task claim & fencing token spec',
              content: `// Distributed Workflow & Saga Execution Engine (Concept Spec)
// Java 17 + Spring Boot + PostgreSQL + Kafka + Redis + Spring AI

package dev.sreehitha.saga;

import java.time.Instant;
import java.util.List;

public class OutboxScheduler {

  // Non-blocking parallel claim prevents duplicate worker execution
  static final String CLAIM_SQL = """
      SELECT id, workflow_id, payload, fencing_token
      FROM workflow_tasks
      WHERE status = 'READY' AND lease_expires_at <= NOW()
      ORDER BY priority DESC, created_at ASC
      FOR UPDATE SKIP LOCKED
      LIMIT :batchSize
      """;

  public record TaskLease(String taskId, long fencingToken, Instant leaseUntil) {}

  public void executeWithCompensation(TaskLease lease, Runnable step, Runnable compensate) {
    try {
      // Workers validate monotonically increasing fencingToken before committing state
      step.run();
    } catch (RuntimeException ex) {
      // Saga compensation reverses prior settlement steps and skips dependent nodes
      compensate.run();
      throw ex;
    }
  }
}
`,
            },
          },
        },
        vulfix: {
          type: 'dir',
          name: 'vulfix',
          path: '/home/sreehitha/projects/vulfix',
          children: {
            'README.md': {
              type: 'file',
              name: 'README.md',
              path: '/home/sreehitha/projects/vulfix/README.md',
              language: 'markdown',
              description: vulfix.subtitle,
              content: `# ${vulfix.name} — ${vulfix.subtitle}

${vulfix.bullets.map((b) => `- ${b}`).join('\n')}
`,
            },
            'triage_agent.py': {
              type: 'file',
              name: 'triage_agent.py',
              path: '/home/sreehitha/projects/vulfix/triage_agent.py',
              language: 'python',
              description: 'Illustrative Trivy + Ollama Gemma-3-1B triage pipeline',
              content: `# VulFix — AI-Powered Vulnerability Triage (Concept Spec)
# Stack: Python | Trivy | Ollama (Gemma-3-1B) | Git API

from dataclasses import dataclass

@dataclass
class TrivyFinding:
    cve_id: str
    package: str
    installed_version: str
    fixed_version: str | None
    severity: str

def triage_finding(finding: TrivyFinding, repo_context: str) -> dict:
    """
    1. Send CVE + dependency reachability context to local Ollama (gemma3:1b)
    2. Classify as TRUE_POSITIVE or FALSE_POSITIVE with rationale
    3. If fixable TRUE_POSITIVE -> patch manifest & open PR via Git API
    """
    is_actionable = bool(finding.fixed_version) and finding.package in repo_context
    verdict = "TRUE_POSITIVE" if is_actionable else "FALSE_POSITIVE"
    return {
        "cve": finding.cve_id,
        "verdict": verdict,
        "target_version": finding.fixed_version,
        "auto_pr": verdict == "TRUE_POSITIVE",
    }
`,
            },
          },
        },
      },
    },
  },
};

export function resolvePath(cwd: string, target: string): string {
  const raw = target.startsWith('~')
    ? `/home/sreehitha${target.slice(1)}`
    : target.startsWith('/')
      ? target
      : `${cwd}/${target}`;

  const parts = raw.split('/').filter(Boolean);
  const stack: string[] = [];
  for (const part of parts) {
    if (part === '.') continue;
    if (part === '..') {
      if (stack.length > 2) stack.pop(); // keep inside /home/sreehitha
    } else {
      stack.push(part);
    }
  }
  const normalized = `/${stack.join('/')}`;
  return normalized.startsWith('/home/sreehitha') ? normalized : '/home/sreehitha';
}

export function getNodeAtPath(path: string): VfsNode | null {
  if (path === '/home/sreehitha' || path === '/') return VFS_ROOT;
  const relative = path.replace(/^\/home\/sreehitha\/?/, '');
  if (!relative) return VFS_ROOT;

  const segments = relative.split('/').filter(Boolean);
  let current: VfsNode = VFS_ROOT;
  for (const seg of segments) {
    if (current.type !== 'dir') return null;
    const direct: VfsNode | undefined = current.children[seg];
    if (direct) {
      current = direct;
      continue;
    }
    const lowerSeg = seg.toLowerCase();
    const matchedKey = Object.keys(current.children).find((k) => k.toLowerCase() === lowerSeg);
    if (!matchedKey) return null;
    current = current.children[matchedKey];
  }
  return current;
}

export function getAllFiles(node: VfsNode = VFS_ROOT): VfsFile[] {
  if (node.type === 'file') return [node];
  return Object.values(node.children).flatMap((child) => getAllFiles(child));
}
