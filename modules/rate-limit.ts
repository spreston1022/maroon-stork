import {
  CustomRateLimitDetails,
  ZuploContext,
  ZuploRequest,
} from "@zuplo/runtime";

export function rateLimitBySamHeader(
  request: ZuploRequest,
  context: ZuploContext,
  policyName: string,
): CustomRateLimitDetails {
  const sam = request.headers.get("sam") || "missing-sam";

  return {
    key: sam,
    requestsAllowed: 3,
    timeWindowMinutes: 1,
  };
}
