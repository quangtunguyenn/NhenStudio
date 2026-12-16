// Business logic lives in services. Route handlers stay thin and call into here.
export function getHealth() {
  return { status: "ok", time: new Date().toISOString() };
}