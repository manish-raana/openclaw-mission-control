/**
 * Add dev team agents to Mission Control
 */

const CONVEX_URL = "http://127.0.0.1:3210";

const agents = [
  { name: "Alex", role: "PM", status: "active", emoji: "📋" },
  { name: "Jordan", role: "Frontend Developer", status: "active", emoji: "🎨" },
  { name: "Casey", role: "Backend Developer", status: "active", emoji: "⚙️" },
  { name: "Sam", role: "QA Engineer", status: "active", emoji: "🔍" },
];

async function addAgents() {
  console.log("Adding dev team agents to Mission Control...\n");
  
  for (const agent of agents) {
    try {
      const response = await fetch(`${CONVEX_URL}/api/agents`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(agent),
      });
      
      if (response.ok) {
        console.log(`✅ Added: ${agent.emoji} ${agent.name} (${agent.role})`);
      } else {
        console.log(`⚠️  Failed to add ${agent.name}: ${response.status}`);
      }
    } catch (err) {
      console.log(`❌ Error adding ${agent.name}:`, err.message);
    }
  }
  
  console.log("\n✅ Done! Refresh Mission Control to see your dev team.");
}

addAgents();
