/**
 * Generates a specific, personalized advice based on which breaches were found...
 * no external API, no cost. Uses simple rules based on what data was exposed.
 */

function getAdvice(breaches) {
    if (!breaches || breaches.length === 0) {
        return "Good news - no breaches found for this email in the records we checked. However, it is still worth using a password manager with unique passwords per site, and turning on notifications wherever it's offered. ";
    }

    const sorted = [...breaches].sort((a,b) => new Date(b.BreachDate) - new Date(a.BreachDate));

    const sections = sorted.map((b) => {
        const classes = b.DataClasses || [];
        const tips = [];

        if (classes.includes("Passwords")) {
            tips.push(`Change your password on ${b.Name} immediately, and anywhere else you reused it.`)
        }
        if (classes.includes("Email Addresses")) {
            tips.push(`Watch for phishing emails pretending to be from ${b.Name} — attackers use breached emails to send convincing fake alerts.`)
        }
        if (classes.includes("Usernames")) {
            tips.push(`Your name/username tied to ${b.Name} is public now — be cautious of anyone referencing it to seem legitimate.`)
        }
        if (classes.includes("Password hints")) {
            tips.push(`${b.Name} exposed password hints, which can make it easier to guess passwords you reused elsewhere — change those too.`)
        }
        if (tips.length === 0) {
            tips.push(`Review any accounts tied to ${b.Name} for suspicious activity.`)
        }
        return `${b.Name} (${b.BreachDate})\n${tips.map((t) => "  • " + t).join("\n")}`;
  });

  const closing = "\n\nGeneral hardening tips:\n  • Use a password manager to generate and store unique passwords per site.\n  • Turn on two-factor authentication (2FA) wherever it's offered.";

  return sections.join("\n\n") + closing;
}

module.exports = { getAdvice };