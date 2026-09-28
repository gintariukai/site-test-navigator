import type { NotificationEvent } from "./types";

export function supervisorNotificationComment(event: NotificationEvent, actionKey: string): string {
  const safeReason = escapeMarkdown(event.reason).replaceAll("@", "@\u200b");
  return `**Lex Supervisor: ${event.action}**\n\n${safeReason}\n\n[PR #${event.pullRequest}](${event.pullRequestUrl}) · head \`${event.headSha.slice(0, 12)}\`\n\n<!-- lex-supervisor:notification ${actionKey} -->`;
}

export function isSupervisorNotificationComment(body: string): boolean {
  return body.includes("<!-- lex-supervisor:notification pr:");
}

function escapeMarkdown(value: string): string {
  return value.replace(/[\\`*_{}\[\]()#+\-.!|>]/g, "\\$&");
}
