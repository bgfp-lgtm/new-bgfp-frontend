/*
 * One place for every enquiry and newsletter form on the site.
 *
 * Submissions go to a Google Apps Script web app. Apps Script answers with a
 * cross-origin redirect, so the request is sent in "no-cors" mode and the
 * browser hides the reply: a script-side failure cannot be detected here.
 * What this does catch, and the old copies did not, is a network failure or
 * a request that hangs; the form then shows its error state instead of a
 * false "success". To check that leads really arrive, send a test enquiry
 * and look for it in the Google Sheet.
 */
const ENQUIRY_ENDPOINT =
  "https://script.google.com/macros/s/AKfycbz_le-IdpRryQJHTL7TTl0aXRp5O3Zj0mD7y8vDa5R1kyB9PH5KzrAhxnu7ZCk3xDIGlg/exec";

const TIMEOUT_MS = 15000;

export async function submitEnquiry(
  payload: Record<string, string>,
): Promise<void> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    // "no-cors" only allows simple headers, so the body is sent as
    // text/plain (as it always was in practice); the script parses the JSON.
    await fetch(ENQUIRY_ENDPOINT, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timer);
  }
}
