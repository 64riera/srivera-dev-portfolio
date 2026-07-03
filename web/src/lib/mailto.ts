export function buildMailtoUrl(to: string, name: string, email: string, message: string): string {
  const subject = encodeURIComponent(`Portfolio — ${name}`);
  const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
  return `mailto:${to}?subject=${subject}&body=${body}`;
}
