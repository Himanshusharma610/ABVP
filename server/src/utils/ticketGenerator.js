/**
 * Generates a unique ticket ID in the format: GRV-XXXXXX
 * Uses a combination of alphanumeric characters for uniqueness
 */
function generateTicketId() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // Removed confusing chars: I,O,0,1
  let result = "GRV-";
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

module.exports = { generateTicketId };
