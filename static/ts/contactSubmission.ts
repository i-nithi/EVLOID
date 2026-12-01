export interface Inquiry {
  name: string;
  email: string;
  project_type: string;
  description: string;
}

/** Web3Forms receives the visitor's email as the Reply-To address. */
export async function submitInquiry(accessKey: string, inquiry: Inquiry, botcheck: boolean): Promise<void> {
  if (!accessKey) throw new Error('The inquiry form is not configured.');
  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: accessKey,
      subject: 'New Project Inquiry | Pseudocode',
      from_name: 'Pseudocode',
      ...inquiry,
      replyto: inquiry.email,
      botcheck,
    }),
  });
  const result: unknown = await response.json();
  if (!response.ok || !result || typeof result !== 'object' || !('success' in result) || result.success !== true) {
    throw new Error('Inquiry submission failed.');
  }
}
