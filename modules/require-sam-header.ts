import { ZuploContext, ZuploRequest } from "@zuplo/runtime";

export default async function (
  request: ZuploRequest,
  context: ZuploContext
) {
  if (!request.headers.get("sam")) {
    return new Response("Missing sam header", { status: 400 });
  }

  return request;
}