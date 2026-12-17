// JWT_SECERT is accepted because the Vercel project variable is spelled that way.
export const getJwtSecret = () => {
  const secret = process.env.JWT_SECRET || process.env.JWT_SECERT;
  if (!secret) {
    throw new Error("JWT secret is not configured (set JWT_SECRET)");
  }
  return secret;
};
