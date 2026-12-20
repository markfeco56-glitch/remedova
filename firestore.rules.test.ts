/**
 * REMEDOVA Firestore Security Rules Specification Tests (Phase 0 TDD Runner)
 * Documents and checks every Dirty Dozen payload rule assertion against firestore.rules.
 */
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";

const rulesPath = path.resolve(process.cwd(), "firestore.rules");
const draftPath = path.resolve(process.cwd(), "DRAFT_firestore.rules");
const source = fs.existsSync(rulesPath)
  ? fs.readFileSync(rulesPath, "utf8")
  : fs.readFileSync(draftPath, "utf8");

export const DIRTY_DOZEN_CHECKS = [
  { name: "Default-deny catch-all at root", pattern: /match \/\{document=\*\*\}[\s\S]*allow read, write: if false;/ },
  { name: "Self-admin escalation blocked (admins create requires isAdmin)", pattern: /match \/admins\/\{userId\}[\s\S]*allow create: if isValidId\(userId\) &&[\s\S]*isAdmin\(\)/ },
  { name: "User profile hasOnly prevents shadow role/isAdmin fields", pattern: /data\.keys\(\)\.hasOnly\(\[\s*'uid', 'displayName', 'email'/ },
  { name: "Email spoofing blocked via email_verified == true", pattern: /request\.auth\.token\.email_verified == true/ },
  { name: "Cross-user profile PII get restricted to owner or admin", pattern: /match \/users\/\{userId\}[\s\S]*allow get: if isValidId\(userId\) && \(isOwner\(userId\) \|\| isAdmin\(\)\);/ },
  { name: "Service request list enforces ownerId filter or admin", pattern: /allow list: if isAdmin\(\) \|\|[\s\S]*resource\.data\.ownerId == request\.auth\.uid/ },
  { name: "Public intake forces status == 'new' and adminNotes == ''", pattern: /incoming\(\)\.status == 'new' &&[\s\S]*incoming\(\)\.adminNotes == ''/ },
  { name: "Spoofed ownerId rejected on intake create", pattern: /\(isSignedIn\(\) && incoming\(\)\.ownerId == request\.auth\.uid\) \|\|[\s\S]*\(!isSignedIn\(\) && incoming\(\)\.ownerId == 'anonymous'\)/ },
  { name: "Strict server timestamp enforcement", pattern: /incoming\(\)\.createdAt == request\.time/ },
  { name: "ID poisoning regex guard on all document IDs", pattern: /id\.matches\('\^\[a-zA-Z0-9_\\\\-\]\+\$'\)/ },
  { name: "Activity logs immutable (update/delete false)", pattern: /match \/activity_logs\/\{logId\}[\s\S]*allow update: if false;[\s\S]*allow delete: if false;/ },
  { name: "Draft CMS content restricted to verified admins", pattern: /match \/content_items\/\{itemId\}[\s\S]*existing\(\)\.status == 'published' \|\| isAdmin\(\)/ }
];

for (const check of DIRTY_DOZEN_CHECKS) {
  assert.match(source, check.pattern, `FAILED rule invariant: ${check.name}`);
}
console.log(`[PASS] Verified ${DIRTY_DOZEN_CHECKS.length}/${DIRTY_DOZEN_CHECKS.length} REMEDOVA security rule invariants.`);
