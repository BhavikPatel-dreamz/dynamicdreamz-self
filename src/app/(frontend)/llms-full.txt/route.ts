import { generateLlmsFullTxt, llmsTextResponse } from "@/lib/llms";

export const dynamic = "force-dynamic";

export async function GET(): Promise<Response> {
  const body = await generateLlmsFullTxt();
  return llmsTextResponse(body);
}
