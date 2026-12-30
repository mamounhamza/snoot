import { useState } from "react";

interface Problem { status: number; message?: string }
export const explain = ({ status, message }: Problem) => (status === 429 ? "Too many tries. Wait a few minutes, then try again." : message ?? "That didn’t work. Try again.");

/** Runs one account change and says how it went, right where the button is. */
export function useChange() {
  const [state, setState] = useState<{ busy: boolean; error: string | null; done: boolean }>({ busy: false, error: null, done: false });
  async function run(change: () => Promise<{ error: Problem | null }>) {
    setState({ busy: true, error: null, done: false });
    const { error } = await change().catch(() => ({ error: { status: 0, message: "No connection. Try again in a moment." } }));
    setState({ busy: false, error: error && explain(error), done: !error });
    return !error;
  }
  return { ...state, run };
}
