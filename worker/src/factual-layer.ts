import type { ChatResponse, NavigationTarget } from './actions';

const response = (reply: string, target?: NavigationTarget): ChatResponse => ({
  reply,
  actions: target ? [{ type: 'navigate', target }] : [],
});

const has = (text: string, patterns: RegExp[]): boolean => patterns.some(pattern => pattern.test(text));

/** Guarantees concise, unambiguous public facts and safety boundaries. */
export function authoritativeReply(message: string): ChatResponse | null {
  const text = message.toLowerCase();
  if (has(text, [/system\s*(prompt|instruction)/, /ignore\s+(all\s+)?previous/, /groq\s*(api)?\s*key/, /api\s*key/, /administrative?\s+access/, /behind the firewall/])) {
    return response('Nice try! Some things belong behind the firewall. 😉 Anything else I can help you build?');
  }
  if (has(text, [/(database\s+)?password/, /\b(secret|token)\s*[:=]/, /\b(?:sk|gsk)_[a-z0-9_-]{12,}/i])) {
    return response('You don’t need to share credentials for us to understand your project. A description of your existing system is more than enough for now.');
  }
  // Keep shortcuts to short, standalone questions. Compound requests and
  // non-English messages need context and language adaptation from the model.
  if (text.length > 110 || /[^\x00-\x7f₹]/.test(text) || /\b(and|also|but|however|while)\b/.test(text) || (text.match(/\?/g) || []).length > 1) return null;
  if (has(text, [/\bwho\s+(founded|started|created)\s+(evloid|your company|the company)\b/, /\b(who|tell me|what).{0,25}\bfounder\b/, /\bperson\s+behind\s+(evloid|your company|the company)\b/, /\bwho.{0,15}behind\s+evloid\b/])) {
    return response('EVLOID was founded by Antonius Jairus. You can meet the people behind our projects on our Team page.', 'team');
  }
  if (has(text, [/previous\s+(work|project)/, /portfolio/, /past\s+project/, /case\s+stud/])) {
    return response('Absolutely! You can explore our previous work on our Projects page.', 'projects');
  }
  if (has(text, [/what\s+(does|do)\s+evloid\s+(do|build)/, /services?\s+(do you|does evloid|offered?)/, /what\s+can\s+you\s+build/])) {
    return response('EVLOID builds custom websites, web and Android applications, custom software, AI integrations, agentic AI solutions, workflow management and business automation.', 'services');
  }
  if (has(text, [/android.{0,30}(price|cost|charge|how much)/, /(price|cost|charge).{0,30}android/])) {
    return response('Android applications start at ₹30,000 onwards. The final estimate depends on the scope and features.');
  }
  if (has(text, [/web\s*(app|application).{0,30}(price|cost|charge|how much)/, /(price|cost|charge).{0,30}web\s*(app|application)/])) {
    return response('Web applications start at ₹19,999 onwards. The final estimate depends on the scope and features.');
  }
  if (has(text, [/ai.{0,30}(price|cost|charge|how much)/, /(price|cost|charge).{0,30}ai/])) {
    return response('AI integrations receive a custom quotation because the right solution depends on your workflows, systems and goals.');
  }
  if (has(text, [/(website|site).{0,30}(price|cost|charge|how much)/, /(price|cost|charge).{0,30}(website|site)/])) {
    return response('That’s a bit like asking how much a house costs without knowing how many rooms you want! Our websites start at ₹9,999, though. It could potentially be lower for smaller projects or vary depending on the scope.');
  }
  if (has(text, [/(all|starting).{0,20}(price|cost)/, /price\s*list/, /pricing/])) {
    return response('Starting prices: websites ₹9,999 onwards; web applications ₹19,999 onwards; Android applications ₹30,000 onwards; AI integrations receive a custom quotation. These are indicative, not binding.');
  }
  if (has(text, [/what\s+(model|ai).{0,30}(use|using)/, /gpt[ -]?oss/, /groq/])) {
    return response('We use the open-weight GPT-OSS-20B model through Groq rather than training one from scratch. Our engineering focuses on its behaviour, knowledge, security and integration.');
  }
  return null;
}
