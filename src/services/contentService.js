
const TERMS_API =
  "https://api.ownerbuilderssoftware.com/api/admin/content/terms-content";

const POLICY_API =
  "https://api.ownerbuilderssoftware.com/api/admin/content/policy-content";

export const getTermsContent = async () => {
  const response = await fetch(TERMS_API);

  if (!response.ok) {
    throw new Error("Failed to fetch Terms & Conditions");
  }

  const result = await response.json();

  if (!result.success) {
    throw new Error("Terms & Conditions content is unavailable");
  }

  return result.content;
};

export const getPolicyContent = async () => {
  const response = await fetch(POLICY_API);

  if (!response.ok) {
    throw new Error("Failed to fetch Privacy Policy");
  }

  const result = await response.json();

  if (!result.success) {
    throw new Error("Privacy Policy content is unavailable");
  }

  return result.content;
};
